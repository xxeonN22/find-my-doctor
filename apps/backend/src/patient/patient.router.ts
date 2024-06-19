import { Router } from "express";
import { patientAuthController } from "./auth/controllers/auth.controller";
import { patientAppointmentsController } from "./appointments/controllers/appointments.controller";
import { patientRatingsController } from "./ratings/controllers/ratings.controller";

export const patientRouter = Router();

patientRouter.get("/", patientAuthController.readPatient);
patientRouter.put("/", patientAuthController.updatePatient);
patientRouter.delete("/", patientAuthController.deletePatient);

patientRouter.post("/register", patientAuthController.registerPatient);

patientRouter.get("/appointments", patientAppointmentsController.readAppointments);
patientRouter.post("/appointments", patientAppointmentsController.createAppointments);
patientRouter.delete("/appointments", patientAppointmentsController.deleteAppointments);

patientRouter.get("appointments/:id", patientAppointmentsController.readAppointment);
patientRouter.delete("appointments/:id", patientAppointmentsController.deleteAppointment);

patientRouter.get("/ratings", patientRatingsController.readRatings);
patientRouter.post("/ratings", patientRatingsController.createRating);
patientRouter.delete("/ratings", patientRatingsController.deleteRatings);

patientRouter.get("/ratings/:id", patientRatingsController.readRatings);
patientRouter.put("/ratings/:id", patientRatingsController.updateRating);
patientRouter.delete("/ratings/:id", patientRatingsController.deleteRating);
