import { Router } from "express";
import { readCityController } from "./city/controllers/data.controller";
import { readFocusController } from "./focus/controllers/data.controller";

export const DataRouter = Router();

DataRouter.get("/focus", readFocusController);
DataRouter.get("/city", readCityController);
