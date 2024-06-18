import type { Request, Response } from "express";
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
import { doctorRatingsRepository } from "../repositories";
import { deleteRequestSchema, readRatingsRequestSchema } from "@/doctor/validation/validationSchemas";
import { buildSortByRating } from "@/doctor/utils/utils";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { RatingsResponse } from "./types/data";

const readAllRatings = async (req: Request, res: Response) => {
  const request = await parseRequest(readRatingsRequestSchema, req, res);
  if (request === null) {
    return;
  }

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

  const doctorId = userDoctor.value.doctor.id;
  const resultPagination = await checkPagination(doctorRatingsRepository.count, doctorId, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: buildSortByRating(request.query),
    },
    pagination: calculatePagination(readPagination),
  };

  const ratings = await doctorRatingsRepository.readMany(params, doctorId);
  if (ratings.isErr) {
    handleRepositoryErrors(ratings.error, res);
    return;
  }

  const ratingsResponse: RatingsResponse = ratings.value;
  res.status(200).send({
    ratings: ratingsResponse,
    pagination: resultPagination,
  });
};

const deleteRating = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);

  if (request === null) {
    return;
  }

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

  const appointments = await doctorRatingsRepository.removeMany(request.query, userDoctor.value.doctor.id);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorRatingsController = {
  readAllRatings,
  deleteRating,
};
