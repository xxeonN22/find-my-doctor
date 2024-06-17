import type { Request, Response } from "express";
import { CredentialsError, calculatePagination, handleRepositoryErrors, parseRequest } from "@/utils/utils";
import { doctorAppointmentsRepository } from "../repositories";
import {
  readAppointmentsRequestSchema,
  readTimeslotsRequestSchema,
  updateAppointmentsRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { AppointmentFilter, AppointmentReadParams, TimeslotFilter } from "../repositories/types/data";
import { buildPagination, buildSortByAppointment, buildTimeFilter } from "@/doctor/utils/utils";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { SortOrder } from "@/types/enum";
import { AppointmentManyResponse, TimeslotManyResponse } from "./types/data";
import { doctorAuthController } from "@/doctor/auth/controllers/auth.controller";

const buildStartTimeOrder = (order: SortOrder) => ({
  sort: {
    orderBy: {
      startTime: order,
    },
  },
});

const readAllAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(readAppointmentsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  if (!(await doctorAuthController.authenticateDoctor(req))) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const pagination = buildPagination(request.query);

  const params = {
    sort: buildSortByAppointment(request.query),
    pagination: calculatePagination(pagination),
  };

  const filter: AppointmentFilter = {
    serviceName: request.query.service,
    ...buildTimeFilter(request.query),
    deletedAt: null,
  };

  const appointments = await doctorAppointmentsRepository.readMany(filter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  const total = await doctorAppointmentsRepository.count(filter);
  if (total.isErr) {
    handleRepositoryErrors(total.error, res);
    return;
  }

  const appointmentsResponse: AppointmentManyResponse = appointments.value;

  res.status(200).send({
    appointments: appointmentsResponse,
    pagination: {
      page: pagination.page,
      total,
    },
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

  const params: AppointmentReadParams = buildStartTimeOrder(SortOrder.asc);

  const timeslots = await doctorAppointmentsRepository.readMany(filter, params);
  if (timeslots.isErr) {
    handleRepositoryErrors(timeslots.error, res);
    return;
  }

  const timeslotsResponse: TimeslotManyResponse = timeslots.value;

  res.status(200).send(timeslotsResponse);
};

export const appointmentControllers = {
  readAllAppointment,
  readTimeslots,
};

const updateAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(updateAppointmentsRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await doctorAuthController.authenticateDoctor(req))) {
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
  const params = buildStartTimeOrder(SortOrder.asc);

  const appointments = await doctorAppointmentsRepository.readMany(filter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send(appointments.value);
};

const deleteAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(updateAppointmentsRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await doctorAuthController.authenticateDoctor(req))) {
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
  const params = buildStartTimeOrder(SortOrder.asc);

  const appointments = await doctorAppointmentsRepository.readMany(filter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send(appointments.value);
};

export const doctorAppointmentsController = {
  readAllAppointment,
  readTimeslots,
  updateAppointments,
  deleteAppointments,
};
