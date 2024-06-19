import type { Request, Response } from "express";
import { UserType } from "@prisma/client";
import {
  CredentialsError,
  NotFoundError,
  authenticateUser,
  buildReadPagination,
  buildSortByAppointment,
  calculatePagination,
  checkPagination,
  handleRepositoryErrors,
  parseRequest,
  buildTimeFilter,
} from "@/utils/utils";
import { patientAppointmentsRepository } from "../repositories";
import {
  deleteRequestSchema,
  readAppointmentsRequestSchema,
  createAppointmentsRequestSchema,
} from "@/patient/validation/validationSchemas";
import { AppointmentCreate, AppointmentFilter } from "../repositories/types/data";
import { patientAuthRepository } from "@/patient/auth/repositories";
import { AppointmentManyResponse, AppointmentResponse } from "./types/data";
import { paramIdRequestSchema } from "@/doctor/validation/validationSchemas";

const createAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(createAppointmentsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const data: AppointmentCreate = request.body.map((body) => ({
    ...body,
    met: body.met ?? false,
  }));

  const appointments = await patientAppointmentsRepository.createMany(data, patient.value.id);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  const appointmentsResponse: AppointmentManyResponse = appointments.value;

  res.status(200).send(appointmentsResponse);
};

const readAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(readAppointmentsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const filter: AppointmentFilter = {
    patientId: patient.value.id,
    doctor: {
      user: {
        ...request.query,
        deletedAt: null,
      },
    },
    ...buildTimeFilter(request.query),
    deletedAt: null,
  };

  const resultPagination = await checkPagination(patientAppointmentsRepository.count, filter, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: buildSortByAppointment(request.query, UserType.PATIENT),
    },
    pagination: calculatePagination(readPagination),
  };

  const appointments = await patientAppointmentsRepository.readMany(filter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  const appointmentsResponse: AppointmentManyResponse = appointments.value;

  res.status(200).send({
    appointments: appointmentsResponse,
    pagination: resultPagination,
  });
};

const readAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const appointments = await patientAppointmentsRepository.read(patient.value.id);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  const appointmentsResponse: AppointmentResponse = appointments.value;

  res.status(200).send(appointmentsResponse);
};

const deleteAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await authenticateUser(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const result = await patientAppointmentsRepository.removeMany(request.query);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

const deleteAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await authenticateUser(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const result = await patientAppointmentsRepository.remove(request.params.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

export const patientAppointmentsController = {
  createAppointments,
  readAppointments,
  readAppointment,
  deleteAppointments,
  deleteAppointment,
};
