import { Router } from "express";
import { guestAppointmentsController } from "./appointments/controllers/appointments.controller";

export const GuestRouter = Router();

GuestRouter.get("/appointments", guestAppointmentsController.readAppointment);

GuestRouter.post("/appointments/:id", guestAppointmentsController.createAppointment);
