import type { Request, Response } from "express";
import { handleRepositoryErrors, parseRequest } from "@/utils/utils";
import { IdRequestSchema, createAppointmentRequestSchema } from "@/guest/validation/validationSchemas";
import { AppointmentCreate } from "../repositories/types/data";
import { AppointmentResponse } from "./types/data";
import { guestAppointmentsRepository } from "../repositories";

const createAppointment = async (req: Request, res: Response) => {
  const request = await parseRequest(createAppointmentRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const data: AppointmentCreate = {
    appointment: {
      ...request.body,
      met: request.body.met ?? false,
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

  const appointmentResponse: AppointmentResponse = appointment.value;

  res.status(201).send(appointmentResponse);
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

  const appointmentResponse: AppointmentResponse = appointment.value;

  res.status(200).send(appointmentResponse);
};

export const guestAppointmentsController = {
  createAppointment,
  readAppointment,
};
