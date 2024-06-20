import cors from "cors";
import express, { type Express, json, urlencoded } from "express";
import session from "express-session";
import { DoctorRouter } from "./doctor/doctor.router";
import { PatientRouter } from "./patient/patient.router";
import { UserRouter } from "./user/user.router";
import { GuestRouter } from "./guest/guest.router";

export const createServer = (): Express => {
  const app = express();

  app.use(cors());

  app.use(json());
  app.use(urlencoded({ extended: true }));

  app.use(
    session({
      secret: `${process.env.SESSION_SECRET}`,
      resave: false,
      name: "sessionId",
      saveUninitialized: true,
      cookie: {
        secure: process.env.HTTPS === "true",
        maxAge: 1000 * 60 * 60 * 24,
        sameSite: "strict",
      },
    }),
  );

  app.use("/doctor", DoctorRouter);
  app.use("/patient", PatientRouter);
  app.use("/user", UserRouter);
  app.use("/guest", GuestRouter);

  app.use((_req, res) => {
    res.status(404).send("Not found");
  });

  return app;
};
