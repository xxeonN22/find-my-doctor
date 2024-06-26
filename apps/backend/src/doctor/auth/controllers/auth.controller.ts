import { Request, Response } from "express";
import { UserType } from "@prisma/client";
import { doctorAuthRepository } from "../repositories";
import {
  CredentialsError,
  authenticateUser,
  deleteProps,
  handleRepositoryErrors,
  hashPassword,
  keepProps,
  parseRequest,
} from "@/utils/utils";
import {
  deleteDoctorRequestSchema,
  paramIdRequestSchema,
  registerDoctorRequestSchema,
  updateDoctorRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { DoctorCreate, DoctorUpdate } from "../repositories/types/data";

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
    address: {
      ...request.body.address,
      isMain: request.body.address.isMain ?? true,
      info: request.body.address.info ?? null,
    },
    contacts: request.body.contacts.map((contact) => ({
      ...contact,
      description: contact.description ?? null,
    })),
  };

  const doctor = await doctorAuthRepository.create(data);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  req.session.userId = doctor.value.userId;

  res.status(201).send();
};

const readDoctorById = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctor = await doctorAuthRepository.read(request.params.id);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  deleteProps(doctor.value, ["userId"]);
  keepProps(doctor.value.user, ["name", "surname"]);
  if (doctor.value.stats) {
    keepProps(doctor.value.stats, ["rating"]);
  }
  doctor.value.degreeAfter = doctor.value.degreeAfter ?? "";

  res.status(200).send(doctor.value);
};

const readDoctor = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const doctor = await doctorAuthRepository.readDoctorByUserId(user.id);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  deleteProps(doctor.value, ["userId"]);
  keepProps(doctor.value.user, ["name", "surname"]);
  if (doctor.value.stats) {
    keepProps(doctor.value.stats, ["rating"]);
  }
  doctor.value.degreeAfter = doctor.value.degreeAfter ?? "";

  const result = {
    ...doctor.value,
    stats: doctor.value.stats ?? {
      rating: 0,
    },
  };

  res.status(200).send(result);
};

const updateDoctor = async (req: Request, res: Response) => {
  const request = await parseRequest(updateDoctorRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const user = await authenticateUser(req, request.body.login.password);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const data: DoctorUpdate = {
    doctor: request.body.doctor,
    user: request.body.user,
  };

  const doctor = await doctorAuthRepository.update(data, user.id);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  deleteProps(doctor.value, ["userId"]);
  keepProps(doctor.value.user, ["name", "surname"]);
  doctor.value.degreeAfter = doctor.value.degreeAfter ?? "";

  res.status(200).send(doctor.value);
};

const deleteDoctor = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteDoctorRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const user = await authenticateUser(req, request.body.password);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const doctor = await doctorAuthRepository.readDoctor(user.id);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  const result = await doctorAuthRepository.softRemove(user.id, doctor.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  req.session.userId = undefined;

  res.status(200).send(doctor.value);
};

export const doctorAuthController = {
  registerDoctor,
  readDoctor,
  readDoctorById,
  updateDoctor,
  deleteDoctor,
};
