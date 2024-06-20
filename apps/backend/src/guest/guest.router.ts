import { Router } from "express";
import { guestAppointmentsController } from "./appointments/controllers/appointments.controller";

export const guestRouter = Router();

guestRouter.get("/appointments", guestAppointmentsController.readAppointment);

guestRouter.post("/appointments/:id", guestAppointmentsController.createAppointment);
