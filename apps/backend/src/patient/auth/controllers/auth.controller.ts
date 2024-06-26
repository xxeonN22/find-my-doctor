import { Request, Response } from "express";
import { UserType } from "@prisma/client";
import { patientAuthRepository } from "../repositories";
import {
  CredentialsError,
  authenticateUser,
  handleRepositoryErrors,
  hashPassword,
  keepProps,
  parseRequest,
} from "@/utils/utils";
import { PatientCreate, PatientUpdate } from "../repositories/types/data";
import {
  deletePatientRequestSchema,
  registerPatientRequestSchema,
  updatePatientRequestSchema,
} from "@/patient/validation/validationSchemas";
import { ReadPatientResponse } from "./types/data";

const registerPatient = async (req: Request, res: Response) => {
  const request = await parseRequest(registerPatientRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const hashedPassword = await hashPassword(request.body.login.password);

  const data: PatientCreate = {
    user: {
      ...request.body.user,
      userType: UserType.PATIENT,
      login: {
        create: {
          username: request.body.login.username,
          ...hashedPassword,
        },
      },
    },
    contacts: request.body.contacts.map((contact) => ({
      ...contact,
      description: contact.description ?? null,
    })),
  };

  const patient = await patientAuthRepository.create(data);
  if (patient.isErr) {
    handleRepositoryErrors(patient.error, res);
    return;
  }

  req.session.userId = patient.value.userId;

  res.status(201).send();
};

const readPatient = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(patient.error, res);
    return;
  }

  const result: ReadPatientResponse = {
    name: patient.value.user.name,
    surname: patient.value.user.surname,
    userId: patient.value.userId,
  };

  if (patient.value.user.login) {
    result.login = {
      username: patient.value.user.login.username,
    };
  }

  res.status(200).send(result);
};

const updatePatient = async (req: Request, res: Response) => {
  const request = await parseRequest(updatePatientRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const user = await authenticateUser(req, request.body.login.password);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const data: PatientUpdate = {
    user: {
      ...request.body.user,
    },
  };

  const patient = await patientAuthRepository.update(data, user.id);
  if (patient.isErr) {
    handleRepositoryErrors(patient.error, res);
    return;
  }

  keepProps(patient.value, ["name", "surname"]);

  res.status(200).send(patient.value);
};

const deletePatient = async (req: Request, res: Response) => {
  const request = await parseRequest(deletePatientRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const user = await authenticateUser(req, request.body.password);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(patient.error, res);
    return;
  }

  const result = await patientAuthRepository.softRemove(user.id, patient.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

export const patientAuthController = {
  registerPatient,
  readPatient,
  updatePatient,
  deletePatient,
};
