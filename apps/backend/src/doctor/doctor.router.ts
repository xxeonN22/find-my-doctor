import { Router } from "express";
import { doctorAppointmentsController } from "@/doctor/appointments/controllers/appointments.controller";
import { doctorAuthController } from "./auth/controllers/auth.controller";
import { doctorHoursController } from "./hours/controllers/hours.controller";
import { doctorHoursExcController } from "./hoursExceptions/controllers/hoursExceptions.controller";
import { doctorServicesController } from "./services/controllers/services.controller";
import { doctorRatingsController } from "./ratings/controllers/ratings.controller";
import { doctorPublicController } from "./public/controllers/public.controller";

export const DoctorRouter = Router();

DoctorRouter.get("/", doctorAuthController.readDoctor);
DoctorRouter.put("/", doctorAuthController.updateDoctor);
DoctorRouter.delete("/", doctorAuthController.deleteDoctor);

DoctorRouter.post("/register", doctorAuthController.registerDoctor);

DoctorRouter.get("/hours", doctorHoursController.readHours);
DoctorRouter.post("/hours", doctorHoursController.createHours);
DoctorRouter.put("/hours", doctorHoursController.updateHours);
DoctorRouter.post("/hours/delete", doctorHoursController.deleteHours);

DoctorRouter.get("/hours/exceptions", doctorHoursExcController.readHoursExceptions);
DoctorRouter.post("/hours/exceptions", doctorHoursExcController.createHoursExceptions);
DoctorRouter.put("/hours/exceptions", doctorHoursExcController.updateHoursExceptions);
DoctorRouter.post("/hours/exceptions/delete", doctorHoursExcController.deleteHoursExceptions);

DoctorRouter.get("/appointments", doctorAppointmentsController.readAppointments);
DoctorRouter.put("/appointments", doctorAppointmentsController.updateAppointments);
DoctorRouter.post("/appointments/delete", doctorAppointmentsController.deleteAppointments);

DoctorRouter.get("/services", doctorServicesController.readServices);
DoctorRouter.post("/services", doctorServicesController.createServices);
DoctorRouter.put("/services", doctorServicesController.updateServices);
DoctorRouter.post("/services/delete", doctorServicesController.deleteAppointments);

DoctorRouter.get("/ratings", doctorRatingsController.readRatings);

DoctorRouter.get("/search", doctorPublicController.searchDoctors);

DoctorRouter.get("/:id", doctorAuthController.readDoctorById);
DoctorRouter.get("/:id/hours", doctorHoursController.readHoursByDoctorId);
DoctorRouter.get("/:id/hours/exceptions", doctorHoursExcController.readHoursExcByDoctorId);
DoctorRouter.get("/:id/timeslots", doctorAppointmentsController.readTimeslots);
DoctorRouter.get("/:id/services", doctorServicesController.readServicesPublic);
DoctorRouter.get("/:id/addresses", doctorPublicController.readAddresses);
DoctorRouter.get("/:id/contacts", doctorPublicController.readContacts);
DoctorRouter.get("/:id/ratings", doctorRatingsController.readRatingsByDoctorId);
