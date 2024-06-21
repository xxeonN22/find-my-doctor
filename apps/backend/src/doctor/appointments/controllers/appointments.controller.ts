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
  BadRequestError,
  deleteProps,
  keepProps,
} from "@/utils/utils";
import { doctorAppointmentsRepository } from "../repositories";
import {
  deleteRequestSchema,
  readAppointmentsRequestSchema,
  readTimeslotsRequestSchema,
  updateAppointmentsRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { AppointmentFilter, TimeslotFilter } from "../repositories/types/data";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { SortOrder } from "@/types/enum";
import { buildAppointmentsDelete } from "@/doctor/utils/utils";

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

  const userDoctor = await doctorAuthRepository.readDoctor(user.id);
  if (userDoctor.isErr || userDoctor.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const filter: AppointmentFilter = {
    doctorId: userDoctor.value.doctor.id,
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
      orderBy: buildSortByAppointment(request.query, UserType.DOCTOR),
    },
    pagination: calculatePagination(readPagination),
  };

  const appointments = await doctorAppointmentsRepository.readMany(filter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  appointments.value.forEach((appointment) => {
    deleteProps(appointment, ["serviceId", "doctorId", "patientId"]);
    deleteProps(appointment.service, ["doctorId"]);
    keepProps(appointment.patient, ["user"]);
    keepProps(appointment.patient.user, ["name", "surname"]);
  });

  res.status(200).send({
    appointments,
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

  timeslots.value.forEach((timeslot) => {
    keepProps(timeslot, ["starTime", "endTime"]);
  });

  res.status(200).send(timeslots);
};

const updateAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(updateAppointmentsRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await authenticateUser(req, undefined))) {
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

  appointments.value.forEach((appointment) => {
    deleteProps(appointment, ["serviceId", "doctorId", "patientId"]);
    deleteProps(appointment.service, ["doctorId"]);
    keepProps(appointment.patient, ["user"]);
    keepProps(appointment.patient.user, ["name", "surname"]);
  });

  res.status(200).send(appointments.value);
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

  const filter = buildAppointmentsDelete(request.body);
  if (filter === undefined) {
    handleRepositoryErrors(new BadRequestError("No parameters supplied"), res);
    return;
  }

  const appointments = await doctorAppointmentsRepository.softRemoveMany(filter);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorAppointmentsController = {
  readAppointments,
  readTimeslots,
  updateAppointments,
  deleteAppointments,
};
