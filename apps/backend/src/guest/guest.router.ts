import { Router } from "express";
import { guestAppointmentsController } from "./appointments/controllers/appointments.controller";

export const GuestRouter = Router();

GuestRouter.post("/appointments/:id", guestAppointmentsController.createAppointment);
