import cors from "cors";
import express, { type Express, json, urlencoded } from "express";

export const createServer = (): Express => {
  const app = express();

  app.use(cors());

  app.use(json());
  app.use(urlencoded({ extended: true }));

  app.use((_req, res) => {
    res.status(404).send("Not found");
  });

  return app;
};
