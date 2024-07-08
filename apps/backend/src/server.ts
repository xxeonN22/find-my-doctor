import cors from "cors";
import express, { type Express, json, urlencoded } from "express";
import session from "express-session";
import { DoctorRouter } from "./doctor/doctor.router";
import { PatientRouter } from "./patient/patient.router";
import { UserRouter } from "./user/user.router";
import { GuestRouter } from "./guest/guest.router";
import { DataRouter } from "./data/data.router";

export const createServer = (): Express => {
  const app = express();

  const allowedOrigins = ["http://localhost:3001", "http://192.168.0.195:9000"];

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        const msg = "The CORS policy for this site does not allow access from the specified Origin.";
        return callback(new Error(msg), false);
      },
      credentials: true,
    }),
  );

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

  app.use("/", UserRouter);
  app.use("/data", DataRouter);
  app.use("/doctor", DoctorRouter);
  app.use("/patient", PatientRouter);
  app.use("/guest", GuestRouter);

  app.use((_req, res) => {
    res.status(404).send("Not found");
  });

  return app;
};
