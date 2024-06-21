import { Request, Response } from "express";
import { doctorHoursExcRepository } from "../repositories";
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
import {
  createOpeningHoursExcRequestSchema,
  deleteRequestSchema,
  readHoursExcPrivRequestSchema,
  readHoursExcPubRequestSchema,
  updateOpeningHoursExcRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { HoursExcFilter } from "../repositories/types/data";

const createHoursExceptions = async (req: Request, res: Response) => {
  const request = await parseRequest(createOpeningHoursExcRequestSchema, req, res);
  if (request === null) {
    return;
  }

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

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId"]);
  });

  res.status(201).send(hours.value);
};

const readHoursExceptions = async (req: Request, res: Response) => {
  const request = await parseRequest(readHoursExcPrivRequestSchema, req, res);
  if (request === null) {
    return;
  }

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

  const filter: HoursExcFilter = { doctorId: userDoctor.value.doctor.id };
  if (request.query.history) {
    filter.date = {
      gt: new Date(),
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

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId"]);
  });

  res.status(200).send({
    exceptions: hours.value,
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

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId", "id"]);
  });

  res.status(200).send({
    exceptions: hours.value,
    pagination: resultPagination,
  });
};

const updateHoursExceptions = async (req: Request, res: Response) => {
  const request = await parseRequest(updateOpeningHoursExcRequestSchema, req, res);
  if (request === null) {
    return;
  }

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

  const data = request.body.map((body) => ({
    id: body.id,
    date: body.date,
    from: body.from ?? null,
    to: body.to ?? null,
  }));

  const result = await doctorHoursExcRepository.updateMany(data);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  const filter = {
    id: {
      in: request.body.map((body) => body.id),
    },
  };
  const hours = await doctorHoursExcRepository.readMany(filter, {});
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId", "id"]);
  });

  res.status(200).send(hours.value);
};

const deleteHoursExceptions = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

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

  const hours = await doctorHoursExcRepository.removeMany(request.body);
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
  deleteHoursExceptions,
};
