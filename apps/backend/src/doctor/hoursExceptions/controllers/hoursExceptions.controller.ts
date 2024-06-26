import { Request, Response } from "express";
import { OpeningHoursException } from "@prisma/client";
import { doctorHoursExcRepository } from "../repositories";
import {
  CredentialsError,
  NotFoundError,
  authenticateUser,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import {
  createOpeningHoursExcRequestSchema,
  paramIdRequestSchema,
  readHoursExcPrivRequestSchema,
  readHoursExcPubRequestSchema,
  updateOpeningHoursExcRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { HoursExcFilter } from "../repositories/types/data";
import { HoursExcResult } from "./types/data";

const buildResult = (hours: OpeningHoursException[], withId: boolean): HoursExcResult =>
  hours.map((hour) => ({
    id: withId ? hour.id : undefined,
    from: hour.from?.toISOString() ?? "",
    to: hour.to?.toISOString() ?? "",
    date: hour.date,
  }));

const createHoursExceptions = async (req: Request, res: Response) => {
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

  const request = await parseRequest(createOpeningHoursExcRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const data = request.body.map((body) => ({
    date: body.date,
    from: body.from ?? null,
    to: body.to ?? null,
  }));

  const hours = await doctorHoursExcRepository.createMany(data, userDoctor.value.doctor.id);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  const result = buildResult(hours.value, true);

  res.status(201).send(result);
};

const readHoursExceptions = async (req: Request, res: Response) => {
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

  const request = await parseRequest(readHoursExcPrivRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const filter: HoursExcFilter = { doctorId: userDoctor.value.doctor.id };
  if (!request.query.history) {
    filter.date = {
      gte: new Date(),
    };
  }

  const resultPagination = await checkPagination(doctorHoursExcRepository.count, filter, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: {
        date: request.query.order,
      },
    },
    pagination: calculatePagination(readPagination),
  };

  const hours = await doctorHoursExcRepository.readMany(filter, params);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  const result = buildResult(hours.value, true);

  res.status(200).send({
    exceptions: result,
    pagination: resultPagination,
  });
};

const readHoursExcByDoctorId = async (req: Request, res: Response) => {
  const request = await parseRequest(readHoursExcPubRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = request.params.id;
  const resultPagination = await checkPagination(doctorHoursExcRepository.count, { doctorId }, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: {
        date: request.query.order,
      },
    },
    pagination: calculatePagination(readPagination),
  };

  const hours = await doctorHoursExcRepository.readMany({ doctorId }, params);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  const result = buildResult(hours.value, false);

  res.status(200).send({
    exceptions: result,
    pagination: resultPagination,
  });
};

const updateHoursExceptions = async (req: Request, res: Response) => {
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

  const request = await parseRequest(updateOpeningHoursExcRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = userDoctor.value.doctor.id;

  const data = request.body.map((body) => ({
    doctorId,
    id: body.id,
    date: body.date,
    from: body.from ?? null,
    to: body.to ?? null,
  }));

  const hours = await doctorHoursExcRepository.updateMany(data);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  const result = buildResult(hours.value, true);

  res.status(200).send(result);
};

const deleteHoursException = async (req: Request, res: Response) => {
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

  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const hours = await doctorHoursExcRepository.remove(request.params.id, userDoctor.value.doctor.id);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send(hours.value);
};

export const doctorHoursExcController = {
  createHoursExceptions,
  readHoursExceptions,
  readHoursExcByDoctorId,
  updateHoursExceptions,
  deleteHoursException,
};
