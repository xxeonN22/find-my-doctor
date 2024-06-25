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
  deleteProps,
  keepProps,
  buildFullnameSearch,
} from "@/utils/utils";
import { patientAppointmentsRepository } from "../repositories";
import {
  deleteRequestSchema,
  readAppointmentsRequestSchema,
  createAppointmentRequestSchema,
} from "@/patient/validation/validationSchemas";
import { AppointmentCreate, AppointmentFilter } from "../repositories/types/data";
import { patientAuthRepository } from "@/patient/auth/repositories";
import { paramIdRequestSchema } from "@/doctor/validation/validationSchemas";
import { doctorServicesRepository } from "@/doctor/services/repositories";

const createAppointment = async (req: Request, res: Response) => {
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

  const request = await parseRequest(createAppointmentRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const service = await doctorServicesRepository.read(request.body.serviceId);
  if (service.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const endTime = new Date(request.body.startTime);
  const time = endTime.getTime() + service.value.duration * 60 * 1000;
  endTime.setTime(time);

  const data: AppointmentCreate = {
    ...request.body,
    endTime,
    met: request.body.met ?? false,
  };

  const appointment = await patientAppointmentsRepository.create(data, patient.value.id);
  if (appointment.isErr) {
    handleRepositoryErrors(appointment.error, res);
    return;
  }

  deleteProps(appointment.value, ["doctorId", "patientId", "serviceId"]);
  deleteProps(appointment.value.service, ["doctorId"]);
  deleteProps(appointment.value.doctor, ["userId"]);
  keepProps(appointment.value.doctor.user, ["name", "surname"]);

  res.status(201).send(appointment.value);
};

const readAppointments = async (req: Request, res: Response) => {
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

  const request = await parseRequest(readAppointmentsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const filter: AppointmentFilter = {
    patientId: patient.value.id,
    doctor: {
      user: {
        ...buildFullnameSearch(request.query),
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

  appointments.value.forEach((appointment) => {
    deleteProps(appointment, ["doctorId", "patientId", "serviceId"]);
    deleteProps(appointment.service, ["doctorId"]);
    deleteProps(appointment.doctor, ["userId"]);
    keepProps(appointment.doctor.user, ["name", "surname"]);
  });

  res.status(200).send({
    appointments: appointments.value,
    pagination: resultPagination,
  });
};

const readAppointment = async (req: Request, res: Response) => {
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

  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const appointment = await patientAppointmentsRepository.read(request.params.id, patient.value.id);
  if (appointment.isErr) {
    handleRepositoryErrors(appointment.error, res);
    return;
  }

  deleteProps(appointment.value, ["doctorId", "patientId", "serviceId"]);
  deleteProps(appointment.value.service, ["doctorId"]);
  deleteProps(appointment.value.doctor, ["userId"]);
  keepProps(appointment.value.doctor.user, ["name", "surname"]);

  res.status(200).send(appointment.value);
};

const deleteAppointments = async (req: Request, res: Response) => {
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

  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await patientAppointmentsRepository.removeMany(request.body, patient.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

const deleteAppointment = async (req: Request, res: Response) => {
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

  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await patientAppointmentsRepository.remove(request.params.id, patient.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

export const patientAppointmentsController = {
  createAppointment,
  readAppointments,
  readAppointment,
  deleteAppointments,
  deleteAppointment,
};
