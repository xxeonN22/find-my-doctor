import { Request, Response } from "express";
import { doctorHoursRepository } from "../repositories";
import { CredentialsError, NotFoundError, authenticateUser, handleRepositoryErrors, parseRequest } from "@/utils/utils";
import {
  createOpeningHoursRequestSchema,
  deleteRequestSchema,
  paramIdRequestSchema,
  updateOpeningHoursRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { doctorAuthRepository } from "@/doctor/auth/repositories";

const readHours = async (req: Request, res: Response) => {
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

  const hours = await doctorHoursRepository.readMany(userDoctor.value.doctor.id);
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

  const hours = await doctorHoursRepository.createMany(request.body, userDoctor.value.doctor.id);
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

  const hours = await doctorHoursRepository.removeMany(request.query);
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
