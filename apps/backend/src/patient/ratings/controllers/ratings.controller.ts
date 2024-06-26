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
  buildFullnameSearch,
} from "@/utils/utils";
import { patientRatingsRepository } from "../repositories";
import {
  createRatingRequestSchema,
  deleteRequestSchema,
  readRatingsRequestSchema,
  updateRatingRequestSchema,
  IdRequestSchema,
} from "@/patient/validation/validationSchemas";
import { buildSortByRating } from "@/doctor/utils/utils";
import { patientAuthRepository } from "@/patient/auth/repositories";
import { GenericDoctorNameFilter } from "@/types/generic";
import { RatingRead } from "../repositories/types/data";
import { RatingsResponse } from "./types/data";

const buildResult = (rating: RatingRead): RatingsResponse => {
  const ratingClone = structuredClone(rating);

  deleteProps(ratingClone, ["doctorId", "patientId"]);
  deleteProps(ratingClone.doctor, ["userId"]);
  keepProps(ratingClone.doctor.user, ["name", "surname"]);
  ratingClone.doctor.degreeAfter ||= "";

  return ratingClone;
};

const createRating = async (req: Request, res: Response) => {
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

  const request = await parseRequest(createRatingRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const rating = await patientRatingsRepository.create(request.body, patient.value.id);
  if (rating.isErr) {
    handleRepositoryErrors(rating.error, res);
    return;
  }

  const result = buildResult(rating.value);

  res.status(201).send(result);
};

const readRatings = async (req: Request, res: Response) => {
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

  const request = await parseRequest(readRatingsRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const filter: GenericDoctorNameFilter = {
    doctor: {
      user: {
        ...buildFullnameSearch(request.query),
        deletedAt: null,
      },
    },
    patientId: patient.value.id,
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

  const result = ratings.value.map((rating) => buildResult(rating));

  res.status(200).send({
    ratings: result,
    pagination: resultPagination,
  });
};

const readRating = async (req: Request, res: Response) => {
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

  const request = await parseRequest(IdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const rating = await patientRatingsRepository.read(request.params.id, patient.value.id);
  if (rating.isErr) {
    handleRepositoryErrors(rating.error, res);
    return;
  }

  const result = buildResult(rating.value);

  res.status(200).send(result);
};

const updateRating = async (req: Request, res: Response) => {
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

  const request = await parseRequest(updateRatingRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const rating = await patientRatingsRepository.update(request.body, request.params.id, patient.value.id);
  if (rating.isErr) {
    handleRepositoryErrors(rating.error, res);
    return;
  }

  deleteProps(rating.value, ["doctorId", "patientId"]);
  deleteProps(rating.value.doctor, ["userId"]);
  keepProps(rating.value.doctor.user, ["name", "surname"]);

  res.status(200).send(rating.value);
};

const deleteRatings = async (req: Request, res: Response) => {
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

  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await patientRatingsRepository.removeMany(request.body, patient.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

const deleteRating = async (req: Request, res: Response) => {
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

  const request = await parseRequest(IdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await patientRatingsRepository.remove(request.params.id, patient.value.id);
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
