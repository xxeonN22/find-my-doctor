import express, { Express } from "express";
import swaggerUi from "swagger-ui-express";
import fs from "fs";
import yaml from "yaml";
import dotenv from "dotenv";

dotenv.config();

const app: Express = express();

process.chdir("../../doc/api-doc/");

if (process.env.NODE_ENV !== "production") {
  const docFile = fs.readFileSync("swagger.yaml", "utf8");
  const swaggerDoc = yaml.parse(docFile);
  app.use("/api-doc", swaggerUi.serve, swaggerUi.setup(swaggerDoc));
}

app.listen(process.env.API_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Find my doctor API on port ${process.env.API_PORT}`);
});
