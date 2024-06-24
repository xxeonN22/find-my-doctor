import { Router } from "express";
import { patientAuthController } from "./auth/controllers/auth.controller";
import { patientAppointmentsController } from "./appointments/controllers/appointments.controller";
import { patientRatingsController } from "./ratings/controllers/ratings.controller";

export const PatientRouter = Router();

PatientRouter.get("/", patientAuthController.readPatient);
PatientRouter.put("/", patientAuthController.updatePatient);
PatientRouter.post("/delete", patientAuthController.deletePatient);

PatientRouter.post("/register", patientAuthController.registerPatient);

PatientRouter.get("/appointments", patientAppointmentsController.readAppointments);
PatientRouter.post("/appointments", patientAppointmentsController.createAppointment);
PatientRouter.post("/appointments/delete", patientAppointmentsController.deleteAppointments);

PatientRouter.get("appointments/:id", patientAppointmentsController.readAppointment);
PatientRouter.delete("appointments/:id", patientAppointmentsController.deleteAppointment);

PatientRouter.get("/ratings", patientRatingsController.readRatings);
PatientRouter.post("/ratings", patientRatingsController.createRating);
PatientRouter.post("/ratings/delete", patientRatingsController.deleteRatings);

PatientRouter.get("/ratings/:id", patientRatingsController.readRatings);
PatientRouter.put("/ratings/:id", patientRatingsController.updateRating);
PatientRouter.delete("/ratings/:id", patientRatingsController.deleteRating);
