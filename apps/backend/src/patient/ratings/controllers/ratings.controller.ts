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
import { patientRatingsRepository } from "../repositories";
import {
  createRatingRequestSchema,
  deleteRequestSchema,
  readRatingsRequestSchema,
  updateRatingRequestSchema,
} from "@/patient/validation/validationSchemas";
import { buildSortByRating } from "@/doctor/utils/utils";
import { RatingsResponse } from "./types/data";
import { patientAuthRepository } from "@/patient/auth/repositories";
import { paramIdRequestSchema } from "@/doctor/validation/validationSchemas";

const createRating = async (req: Request, res: Response) => {
  const request = await parseRequest(createRatingRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate patient"), res);
    return;
  }
  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const rating = await patientRatingsRepository.create(request.body, patient.value.id);
  if (rating.isErr) {
    handleRepositoryErrors(rating.error, res);
    return;
  }

  const ratingResult = await patientRatingsRepository.read(rating.value.id);
  if (ratingResult.isErr) {
    handleRepositoryErrors(ratingResult.error, res);
    return;
  }

  const ratingsResponse: RatingsResponse = ratingResult.value;
  res.status(200).send(ratingsResponse);
};

const readRatings = async (req: Request, res: Response) => {
  const request = await parseRequest(readRatingsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate patient"), res);
    return;
  }
  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const filter = {
    doctor: {
      user: {
        name: request.query.name,
        surname: request.query.surname,
        deletedAt: null,
      },
    },
  };

  const resultPagination = await checkPagination(patientRatingsRepository.count, filter, request.query, res);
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

  const ratings = await patientRatingsRepository.readMany(filter, params);
  if (ratings.isErr) {
    handleRepositoryErrors(ratings.error, res);
    return;
  }

  const ratingsResponse: RatingsResponse[] = ratings.value;
  res.status(200).send({
    ratings: ratingsResponse,
    pagination: resultPagination,
  });
};

const readRating = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate patient"), res);
    return;
  }

  const rating = await patientRatingsRepository.read(request.params.id);
  if (rating.isErr) {
    handleRepositoryErrors(rating.error, res);
    return;
  }

  const ratingResponse: RatingsResponse = rating.value;
  res.status(200).send(ratingResponse);
};

const updateRating = async (req: Request, res: Response) => {
  const request = await parseRequest(updateRatingRequestSchema, req, res);

  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate patient"), res);
    return;
  }

  const rating = await patientRatingsRepository.update(request.body, request.params.id);
  if (rating.isErr) {
    handleRepositoryErrors(rating.error, res);
    return;
  }

  res.status(200).send(rating.value);
};

const deleteRatings = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);

  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate patient"), res);
    return;
  }
  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const result = await patientRatingsRepository.removeMany(request.query);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

const deleteRating = async (req: Request, res: Response) => {
  const request = await parseRequest(paramIdRequestSchema, req, res);

  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate patient"), res);
    return;
  }

  const result = await patientRatingsRepository.remove(request.params.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

export const patientRatingsController = {
  createRating,
  readRatings,
  readRating,
  updateRating,
  deleteRatings,
  deleteRating,
};
