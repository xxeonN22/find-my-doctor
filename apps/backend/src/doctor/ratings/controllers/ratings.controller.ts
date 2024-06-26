import type { Request, Response } from "express";
import {
  CredentialsError,
  NotFoundError,
  authenticateUser,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  deleteProps,
  handleRepositoryErrors,
  keepProps,
  parseRequest,
} from "@/utils/utils";
import { doctorRatingsRepository } from "../repositories";
import {
  deleteRequestSchema,
  readRatingsByDoctorIdRequestSchema,
  readRatingsRequestSchema,
} from "@/doctor/validation/validationSchemas";
import { buildSortByRating } from "@/doctor/utils/utils";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { RatingResult } from "../repositories/types/data";
import { RatingsResponse } from "./types/data";

const buildResult = (ratings: RatingResult[]): RatingsResponse =>
  ratings.map((rating) => {
    const ratingClone = structuredClone(rating);
    deleteProps(ratingClone, ["doctorId", "patientId"]);
    keepProps(ratingClone.patient, ["user"]);
    keepProps(ratingClone.patient.user, ["name", "surname"]);
    ratingClone.text = ratingClone.text ?? "";

    return ratingClone;
  });

const readRatings = async (req: Request, res: Response) => {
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

  const request = await parseRequest(readRatingsRequestSchema, req, res);
  if (request === null) {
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

  const result = buildResult(ratings.value);

  res.status(200).send({
    ratings: result,
    pagination: resultPagination,
  });
};

const readRatingsByDoctorId = async (req: Request, res: Response) => {
  const request = await parseRequest(readRatingsByDoctorIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = request.params.id;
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

  const result = buildResult(ratings.value);

  res.status(200).send({
    ratings: result,
    pagination: resultPagination,
  });
};

const deleteRating = async (req: Request, res: Response) => {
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

  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const appointments = await doctorRatingsRepository.removeMany(request.body, userDoctor.value.doctor.id);
  if (appointments.isErr) {
    handleRepositoryErrors(appointments.error, res);
    return;
  }

  res.status(200).send();
};

export const doctorRatingsController = {
  readRatings,
  readRatingsByDoctorId,
  deleteRating,
};
