import { Request, Response } from "express";
import { doctorHoursRepository } from "../repositories";
import {
  CredentialsError,
  NotFoundError,
  authenticateUser,
  deleteProps,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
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

  const hours = await doctorHoursRepository.readMany({ doctorId: userDoctor.value.doctor.id });
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId"]);
  });

  res.status(200).send(hours.value);
};

const readHoursByDoctorId = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const hours = await doctorHoursRepository.readMany({ doctorId: request.params.id });
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  hours.value.forEach((hour) => {
    deleteProps(hour, ["id", "doctorId"]);
  });

  res.status(200).send(hours.value);
};

const createHours = async (req: Request, res: Response) => {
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

  const request = await parseRequest(createOpeningHoursRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const hours = await doctorHoursRepository.createMany(request.body, userDoctor.value.doctor.id);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId"]);
  });

  res.status(201).send(hours.value);
};

const updateHours = async (req: Request, res: Response) => {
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

  const request = await parseRequest(updateOpeningHoursRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await doctorHoursRepository.updateMany(request.body);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  const filter = {
    id: {
      in: request.body.map((body) => body.id),
    },
  };
  const hours = await doctorHoursRepository.readMany(filter);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  hours.value.forEach((hour) => {
    deleteProps(hour, ["doctorId"]);
  });

  res.status(200).send(hours.value);
};

const deleteHours = async (req: Request, res: Response) => {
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

  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const hours = await doctorHoursRepository.removeMany(request.body);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorHoursController = {
  readHours,
  readHoursByDoctorId,
  createHours,
  updateHours,
  deleteHours,
};
