import type { Request, Response } from "express";
import {
  CredentialsError,
  NotFoundError,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import { doctorAppointmentsRepository } from "../repositories";
import {
  deleteRequestSchema,
  readAppointmentsRequestSchema,
  readTimeslotsRequestSchema,
  updateAppointmentsRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { AppointmentFilter, TimeslotFilter } from "../repositories/types/data";
import { buildSortByAppointment, buildTimeFilter } from "@/doctor/utils/utils";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { SortOrder } from "@/types/enum";
import { AppointmentManyResponse, TimeslotManyResponse } from "./types/data";
import { doctorAuthController } from "@/doctor/auth/controllers/auth.controller";

const readAllAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(readAppointmentsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const userId = await doctorAuthController.authenticateDoctor(req, undefined);
  if (userId === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const user = await doctorAuthRepository.readDoctor(userId);
  if (user.isErr || user.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const filter: AppointmentFilter = {
    doctorId: user.value.doctor.id,
    serviceName: request.query.service,
    ...buildTimeFilter(request.query),
    deletedAt: null,
  };

  const resultPagination = await checkPagination(doctorAppointmentsRepository.count, filter, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: buildSortByAppointment(request.query),
    },
    pagination: calculatePagination(readPagination),
  };

  const appointments = await doctorAppointmentsRepository.readMany(filter, params);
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

const readTimeslots = async (req: Request, res: Response) => {
  const request = await parseRequest(readTimeslotsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = request.params.id;

  const doctor = await doctorAuthRepository.read(doctorId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  const filter: TimeslotFilter = {
    doctorId,
    ...buildTimeFilter(request.query),
    deletedAt: null,
  };

  const readPagination = buildReadPagination({});

  const params = {
    sort: {
      orderBy: {
        startTime: SortOrder.asc,
      },
    },
    pagination: calculatePagination(readPagination),
  };

  const timeslots = await doctorAppointmentsRepository.readMany(filter, params);
  if (timeslots.isErr) {
    handleRepositoryErrors(timeslots.error, res);
    return;
  }

  const timeslotsResponse: TimeslotManyResponse = timeslots.value;

  res.status(200).send(timeslotsResponse);
};

const updateAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(updateAppointmentsRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await doctorAuthController.authenticateDoctor(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const updateResult = await doctorAppointmentsRepository.updateMany(request.body);
  if (updateResult.isErr) {
    handleRepositoryErrors(updateResult.error, res);
    return;
  }

  const filter: AppointmentFilter = {
    id: {
      in: request.body.map((ids) => ids.id),
    },
    deletedAt: null,
  };

  const params = {
    sort: {
      orderBy: {
        startTime: SortOrder.asc,
      },
    },
  };

  const appointments = await doctorAppointmentsRepository.readMany(filter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send(appointments.value);
};

const deleteAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await doctorAuthController.authenticateDoctor(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const appointments = await doctorAppointmentsRepository.removeMany(request.query);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorAppointmentsController = {
  readAllAppointment,
  readTimeslots,
  updateAppointments,
  deleteAppointments,
};
