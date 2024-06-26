import express, { Express } from "express";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";
import refParser from "@apidevtools/json-schema-ref-parser";
import fs from "fs";

dotenv.config();

const app: Express = express();

if (process.env.NODE_ENV !== "production") {
  refParser.dereference("../../doc/api-doc/swagger.yaml").then((doc) => {
    fs.writeFile("../../doc/api-doc/swagger.json", JSON.stringify(doc), (err) => {
      if (err) {
        // eslint-disable-next-line no-console
        console.log(err);
      }
    });
    app.use("/", swaggerUi.serve, swaggerUi.setup(doc));
  });
}

app.listen(process.env.API_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Find my doctor API on port ${process.env.API_PORT}`);
});
