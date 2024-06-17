import { Request, Response } from "express";
import { doctorHoursRepository } from "../repositories";
import { CredentialsError, NotFoundError, handleRepositoryErrors, parseRequest } from "@/utils/utils";
import {
  createOpeningHoursRequestSchema,
  deleteRequestSchema,
  paramIdRequestSchema,
  updateOpeningHoursRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { doctorAuthController } from "@/doctor/auth/controllers/auth.controller";

const readHours = async (req: Request, res: Response) => {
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

  const hours = await doctorHoursRepository.readMany(user.value.doctor.id);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send(hours.value);
};

const readhoursByDoctorId = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const hours = await doctorHoursRepository.readMany(request.params.id);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send(hours.value);
};

const createHours = async (req: Request, res: Response) => {
  const request = await parseRequest(createOpeningHoursRequestSchema, req, res);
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

  const hours = await doctorHoursRepository.createMany(request.body, user.value.doctor.id);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(201).send(hours.value);
};

const updateHours = async (req: Request, res: Response) => {
  const request = await parseRequest(updateOpeningHoursRequestSchema, req, res);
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

  const hours = await doctorHoursRepository.updateMany(request.body);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send(hours.value);
};

const deleteHours = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);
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

  const ids = {
    ids: request.ids,
  };

  const hours = await doctorHoursRepository.removeMany(ids);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorHoursController = {
  readHours,
  readhoursByDoctorId,
  createHours,
  updateHours,
  deleteHours,
};
