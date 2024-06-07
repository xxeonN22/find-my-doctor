import express, { Express } from "express";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";
import refParser from "@apidevtools/json-schema-ref-parser";

dotenv.config();

const app: Express = express();

if (process.env.NODE_ENV !== "production") {
  const swaggerDoc = await refParser.dereference("../../doc/api-doc/swagger.yaml");
  app.use("/api-doc", swaggerUi.serve, swaggerUi.setup(swaggerDoc));
}

app.listen(process.env.API_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Find my doctor API on port ${process.env.API_PORT}`);
});
