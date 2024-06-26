import type { Request, Response } from "express";
import { DoctorService } from "@prisma/client";
import {
  CredentialsError,
  NotFoundError,
  authenticateUser,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  deleteProps,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import { doctorServicesRepository } from "../repositories";
import {
  createServicesRequestSchema,
  paramIdRequestSchema,
  readServicesPubRequestSchema,
  readServicesRequestSchema,
  updateServicesRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { buildSortByServices } from "@/doctor/utils/utils";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { ServiceResponse } from "./types/data";

const buildResult = (services: DoctorService[]): ServiceResponse =>
  services.map((service) => {
    const serviceClone = structuredClone(service);
    deleteProps(serviceClone, ["doctorId", "deletedAt"]);
    serviceClone.description = service.description ?? "";
    return serviceClone;
  });

const createServices = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const userDoctor = await doctorAuthRepository.readDoctor(user.id);
  if (userDoctor.isErr || userDoctor.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(createServicesRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const data = request.body.map((body) => ({
    ...body,
    description: body.description ?? null,
  }));

  const services = await doctorServicesRepository.createMany(data, userDoctor.value.doctor.id);
  if (services.isErr) {
    handleRepositoryErrors(services.error, res);
    return;
  }

  const result = buildResult(services.value);

  res.status(201).send(result);
};

const readServices = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const userDoctor = await doctorAuthRepository.readDoctor(user.id);
  if (userDoctor.isErr || userDoctor.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(readServicesRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = userDoctor.value.doctor.id;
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

  const result = buildResult(services.value);

  res.status(200).send({
    services: result,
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

  const result = buildResult(services.value);

  res.status(200).send({
    services: result,
    pagination: resultPagination,
  });
};

const updateServices = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const userDoctor = await doctorAuthRepository.readDoctor(user.id);
  if (userDoctor.isErr || userDoctor.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(updateServicesRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = userDoctor.value.doctor.id;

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

  const result = buildResult(services.value);

  res.status(200).send(result);
};

const deleteService = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const userDoctor = await doctorAuthRepository.readDoctor(user.id);
  if (userDoctor.isErr || userDoctor.value.doctor === null) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const appointments = await doctorServicesRepository.softRemove(request.params.id, userDoctor.value.doctor.id);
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
  deleteService,
};
