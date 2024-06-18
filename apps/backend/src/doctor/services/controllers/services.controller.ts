import type { Request, Response } from "express";
import {
  CredentialsError,
  NotFoundError,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import { doctorServicesRepository } from "../repositories";
import {
  createServicesRequestSchema,
  deleteRequestSchema,
  readServicesPubRequestSchema,
  readServicesRequestSchema,
  updateServicesRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { buildSortByServices } from "@/doctor/utils/utils";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { doctorAuthController } from "@/doctor/auth/controllers/auth.controller";
import { ServiceResponse } from "./types/data";

const createServices = async (req: Request, res: Response) => {
  const request = await parseRequest(createServicesRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const userId = await doctorAuthController.authenticateDoctor(req, undefined);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const user = await doctorAuthRepository.readDoctor(userId);
  if (user.isErr || user.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const data = request.body.map((body) => ({
    ...body,
    description: body.description ?? null,
  }));

  const services = await doctorServicesRepository.createMany(data, user.value.doctor.id);
  if (services.isErr) {
    handleRepositoryErrors(services.error, res);
    return;
  }

  res.status(201).send(services.value);
};

const readServices = async (req: Request, res: Response) => {
  const request = await parseRequest(readServicesRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const userId = await doctorAuthController.authenticateDoctor(req, undefined);
  if (userId === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const user = await doctorAuthRepository.readDoctor(userId);
  if (user.isErr || user.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const doctorId = user.value.doctor.id;
  const resultPagination = await checkPagination(doctorServicesRepository.count, doctorId, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: buildSortByServices(request.query),
    },
    pagination: calculatePagination(readPagination),
  };

  const services = await doctorServicesRepository.readMany(params, doctorId);
  if (services.isErr) {
    handleRepositoryErrors(services.error, res);
    return;
  }

  const servicesResponse: ServiceResponse = services.value;

  res.status(200).send({
    appointments: servicesResponse,
    pagination: resultPagination,
  });
};

const readServicesPublic = async (req: Request, res: Response) => {
  const request = await parseRequest(readServicesPubRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = request.params.id;
  const resultPagination = await checkPagination(doctorServicesRepository.count, doctorId, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: buildSortByServices(request.query),
    },
    pagination: calculatePagination(readPagination),
  };

  const services = await doctorServicesRepository.readMany(params, doctorId);
  if (services.isErr) {
    handleRepositoryErrors(services.error, res);
    return;
  }

  const servicesResponse: ServiceResponse = services.value;

  res.status(200).send({
    appointments: servicesResponse,
    pagination: resultPagination,
  });
};

const updateServices = async (req: Request, res: Response) => {
  const request = await parseRequest(updateServicesRequestSchema, req, res);

  if (request === null) {
    return;
  }

  const userId = await doctorAuthController.authenticateDoctor(req, undefined);
  if (userId === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const user = await doctorAuthRepository.readDoctor(userId);
  if (user.isErr || user.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const doctorId = user.value.doctor.id;

  const data = request.body.map((body) => ({
    ...body,
    description: body.description ?? null,
  }));

  const updateResult = await doctorServicesRepository.updateMany(data);
  if (updateResult.isErr) {
    handleRepositoryErrors(updateResult.error, res);
    return;
  }

  const services = await doctorServicesRepository.readMany({}, doctorId);
  if (services.isErr) {
    handleRepositoryErrors(services.error, res);
    return;
  }

  res.status(200).send(services.value);
};

const deleteAppointments = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);

  if (request === null) {
    return;
  }

  if (!(await doctorAuthController.authenticateDoctor(req, undefined))) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const appointments = await doctorServicesRepository.removeMany(request.query);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorServicesController = {
  createServices,
  readServices,
  readServicesPublic,
  updateServices,
  deleteAppointments,
};
