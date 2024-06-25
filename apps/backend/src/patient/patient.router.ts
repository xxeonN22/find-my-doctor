import { Router } from "express";
import { patientAuthController } from "./auth/controllers/auth.controller";
import { patientAppointmentsController } from "./appointments/controllers/appointments.controller";
import { patientRatingsController } from "./ratings/controllers/ratings.controller";
import { patientLikedController } from "./likes/controllers/likes.controller";

export const PatientRouter = Router();

PatientRouter.get("/", patientAuthController.readPatient);
PatientRouter.put("/", patientAuthController.updatePatient);
PatientRouter.post("/delete", patientAuthController.deletePatient);

PatientRouter.post("/register", patientAuthController.registerPatient);

PatientRouter.get("/appointments", patientAppointmentsController.readAppointments);
PatientRouter.post("/appointments", patientAppointmentsController.createAppointment);

PatientRouter.get("appointments/:id", patientAppointmentsController.readAppointment);
PatientRouter.delete("appointments/:id", patientAppointmentsController.deleteAppointment);

PatientRouter.get("/ratings", patientRatingsController.readRatings);

PatientRouter.get("/ratings/:id", patientRatingsController.readRatings);

PatientRouter.get("/likes", patientLikedController.readLiked);
PatientRouter.post("/likes/:doctorId", patientLikedController.createLiked);
PatientRouter.delete("/likes/:doctorId", patientLikedController.deleteLiked);
