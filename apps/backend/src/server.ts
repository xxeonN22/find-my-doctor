import cors from "cors";
import express, { type Express, json, urlencoded } from "express";
import { UserRouter } from "./user/user.router";

export const createServer = (): Express => {
  const app = express();

  app.use(cors());

  app.use(json());
  app.use(urlencoded({ extended: true }));

  app.use("/user", UserRouter);

  app.use((_req, res) => {
    res.status(404).send("Not found");
  });

  return app;
};
