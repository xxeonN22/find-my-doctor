import type { Request, Response } from "express";
import { Day, UserType } from "@prisma/client";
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
import { AppointmentFilter } from "../repositories/types/data";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { buildAppointmentsDelete } from "@/doctor/utils/utils";
import { doctorServicesRepository } from "@/doctor/services/repositories";
import { doctorHoursRepository } from "@/doctor/hours/repositories";
import { ReadFilter } from "@/doctor/hours/repositories/types/data";

const readAppointments = async (req: Request, res: Response) => {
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

  const request = await parseRequest(readAppointmentsRequestSchema, req, res);
  if (request === null) {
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
    deleteProps(appointment, ["serviceId", "doctorId", "patientId", "deletedAt"]);
    deleteProps(appointment.service, ["doctorId", "deletedAt"]);
    keepProps(appointment.patient, ["user"]);
    keepProps(appointment.patient.user, ["name", "surname"]);
  });

  res.status(200).send({
    appointments,
    pagination: resultPagination,
  });
};

const splitIntervalByDuration = (startTime: Date, endTime: Date, date: Date, durationMinutes: number): Date[] => {
  const intervals: Date[] = [];
  const startDate = new Date(date);
  startDate.setHours(startTime.getUTCHours() + 2, startTime.getMinutes(), 0, 0);

  const endDate = new Date(date);
  endDate.setHours(endTime.getUTCHours() + 2, endTime.getMinutes(), 0, 0);

  let currentStartTime = new Date(startDate);

  while (currentStartTime < endDate) {
    const currentEndTime = new Date(currentStartTime.getTime() + durationMinutes * 60000);
    intervals.push(currentStartTime);
    currentStartTime = currentEndTime;
  }
  return intervals;
};

const dayOfWeekMap: { [key: number]: Day } = {
  0: Day.Nedela,
  1: Day.Pondelok,
  2: Day.Utorok,
  3: Day.Streda,
  4: Day.Stvrtok,
  5: Day.Piatok,
  6: Day.Sobota,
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

  const service = await doctorServicesRepository.read(request.query.serviceId);
  if (service.isErr) {
    handleRepositoryErrors(service.error, res);
    return;
  }

  const hoursFilter: ReadFilter = {
    doctorId,
  };
  const openingHours = await doctorHoursRepository.readMany(hoursFilter);
  if (openingHours.isErr) {
    handleRepositoryErrors(openingHours.error, res);
    return;
  }

  const weekday = dayOfWeekMap[request.query.date.getDay()];
  const hours = openingHours.value.filter((h) => h.day === weekday);

  if (hours.length === 0 || hours.at(0)?.from === undefined || hours.at(0)?.to! === undefined) {
    res.status(200).send([]);
    return;
  }

  const appointmentsFilter: AppointmentFilter = {
    doctorId,
    ...buildTimeFilter({ date: request.query.date }),
    deletedAt: null,
  };

  const params = {};

  const appointments = await doctorAppointmentsRepository.readMany(appointmentsFilter, params);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  const timeslots = splitIntervalByDuration(
    hours.at(0)?.from!,
    hours.at(0)?.to!,
    request.query.date,
    service.value.duration,
  );

  const availableTimeslots = timeslots.filter((slot) => {
    const slotEnd = new Date(slot.getTime() + service.value.duration * 60000);
    return !appointments.value.some((appointment) => {
      const appointmentStart = new Date(appointment.startTime);
      const appointmentEnd = new Date(appointmentStart.getTime() + service.value.duration * 60000);
      return (
        (slot >= appointmentStart && slot < appointmentEnd) || (slotEnd > appointmentStart && slotEnd <= appointmentEnd)
      );
    });
  });

  res.status(200).send(availableTimeslots);
};

const updateAppointments = async (req: Request, res: Response) => {
  if (!(await authenticateUser(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const request = await parseRequest(updateAppointmentsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const appointments = await doctorAppointmentsRepository.updateMany(request.body);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  appointments.value.forEach((appointment) => {
    deleteProps(appointment, ["serviceId", "doctorId", "patientId", "deletedAt"]);
    deleteProps(appointment.service, ["doctorId", "deletedAt"]);
    keepProps(appointment.patient, ["user"]);
    keepProps(appointment.patient.user, ["name", "surname"]);
  });

  res.status(200).send(appointments.value);
};

const deleteAppointments = async (req: Request, res: Response) => {
  if (!(await authenticateUser(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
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
