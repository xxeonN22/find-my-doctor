import { Router } from "express";
import { appointmentControllers } from "@/doctor/appointments/controllers/appointments.controller";
import { doctorAuthController } from "./auth/controllers/auth.controller";

export const DoctorRouter = Router();

DoctorRouter.put("/", doctorAuthController.updateDoctor);
DoctorRouter.get("/:id/timeslots", appointmentControllers.readTimeslots);
DoctorRouter.post("/register", doctorAuthController.registerDoctor);
