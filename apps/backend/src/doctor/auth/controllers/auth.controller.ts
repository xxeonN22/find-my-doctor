import { Request, Response } from "express";
import { UserType } from "@prisma/client";
import { doctorAuthRepository } from "../repositories";
import { CredentialsError, checkPassword, handleRepositoryErrors, hashPassword, parseRequest } from "@/utils/utils";
import {
  deleteDoctorRequestSchema,
  paramIdRequestSchema,
  registerDoctorRequestSchema,
  updateDoctorRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { DoctorCreate, DoctorUpdate } from "../repositories/types/data";
import { userLoginRepository } from "@/user/login/repositories";

/**
 * Looks for userId in session, it should be there if the doctor successfuly logged in
 * Based on the userId fetches User and Login, if password is supplied also checks if it's the correct one
 *
 * @param req request session
 * @param password password to check
 * @returns undefined if user was not found, else userId
 */
const authenticateDoctor = async (req: Request, password: string | undefined): Promise<number | undefined> => {
  if (!req.session.userId) {
    return undefined;
  }

  const user = await userLoginRepository.readUserLogin(req.session.userId);
  if (user.isErr || !user.value.login) {
    return undefined;
  }

  if (password) {
    const dbPassword = {
      salt: user.value.login.salt,
      password: user.value.login.password,
    };

    if (!(await checkPassword(dbPassword, password))) {
      return undefined;
    }
  }

  return user.value.id;
};

const registerDoctor = async (req: Request, res: Response) => {
  const request = await parseRequest(registerDoctorRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const hashedPassword = await hashPassword(request.body.login.password);

  const data: DoctorCreate = {
    doctor: {
      ...request.body.doctor,
      degreeAfter: request.body.doctor.degreeAfter ?? null,
    },
    user: {
      ...request.body.user,
      userType: UserType.DOCTOR,
      login: {
        create: {
          username: request.body.login.username,
          ...hashedPassword,
        },
      },
    },
  };

  const doctor = await doctorAuthRepository.create(data);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  req.session.userId = doctor.value.userId;

  res.status(201).send();
};

const readDoctor = async (req: Request, res: Response) => {
  const userId = await authenticateDoctor(req, undefined);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const doctor = await doctorAuthRepository.readDoctor(userId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  res.status(201).send(doctor);
};

const updateDoctor = async (req: Request, res: Response) => {
  const request = await parseRequest(updateDoctorRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const userId = await authenticateDoctor(req, request.body.login.password);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const data: DoctorUpdate = {
    doctor: request.body.doctor,
    user: request.body.user,
  };

  const doctor = await doctorAuthRepository.update(data, userId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  res.status(201).send(doctor);
};

const deleteDoctor = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteDoctorRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const userId = await authenticateDoctor(req, request.body.password);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const doctor = await doctorAuthRepository.readDoctor(userId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  const result = await doctorAuthRepository.softRemove(userId, doctor.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send(doctor);
};

const readDoctorById = async (req: Request, res: Response) => {
  const request = parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const userId = await authenticateDoctor(req, undefined);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const doctor = await doctorAuthRepository.readDoctor(userId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  res.status(201).send(doctor);
};

export const doctorAuthController = {
  authenticateDoctor,
  registerDoctor,
  readDoctor,
  readDoctorById,
  updateDoctor,
  deleteDoctor,
};
