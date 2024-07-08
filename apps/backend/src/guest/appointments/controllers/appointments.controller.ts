import type { Request, Response } from "express";
import { NotFoundError, deleteProps, handleRepositoryErrors, keepProps, parseRequest } from "@/utils/utils";
import { IdRequestSchema, createAppointmentRequestSchema } from "@/guest/validation/validationSchemas";
import { AppointmentCreate } from "../repositories/types/data";
import { guestAppointmentsRepository } from "../repositories";
import { calculateAppointmentEndTime } from "@/patient/utils/utils";

const createAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(createAppointmentRequestSchema, req, res);

  if (request === null) {
    return;
  }

  const endTime = await calculateAppointmentEndTime(request.body.serviceId, request.body.startTime);

  if (endTime === undefined) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const data: AppointmentCreate = {
    appointment: {
      doctorId: request.body.doctorId,
      serviceId: request.body.serviceId,
      startTime: request.body.startTime,
      endTime,
      met: request.body.met ?? false,
      notes: request.body.notes,
    },
    contacts: request.body.contacts.map((contact) => ({
      ...contact,
      description: contact.description ?? null,
    })),
    user: request.body.patient,
  };

  const appointment = await guestAppointmentsRepository.create(data);

  if (appointment.isErr) {
    handleRepositoryErrors(appointment.error, res);
    return;
  }

  deleteProps(appointment.value.service, ["doctorId"]);
  keepProps(appointment.value.patient.user, ["name", "surname"]);
  deleteProps(appointment.value.doctor, ["userId"]);
  keepProps(appointment.value.doctor.user, ["name", "surname"]);

  res.status(201).send(appointment.value);
};

const readAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(IdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  // TODO AUTH maybe send like authentication code with one time use to patient?

  const appointment = await guestAppointmentsRepository.read(request.params.id);
  if (appointment.isErr) {
    handleRepositoryErrors(appointment.error, res);
    return;
  }

  deleteProps(appointment.value.service, ["doctorId"]);
  keepProps(appointment.value.patient.user, ["name", "surname"]);
  deleteProps(appointment.value.doctor, ["userId"]);
  keepProps(appointment.value.doctor.user, ["name", "surname"]);

  res.status(200).send(appointment.value);
};

export const guestAppointmentsController = {
  createAppointment,
  readAppointment,
};
