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
  deleteProps,
  keepProps,
  buildFullnameSearch,
  getMainAddressOrFirst,
} from "@/utils/utils";
import { patientLikedRepository } from "../repositories";
import { likedRequestSchema, readLikedRequestSchema } from "@/patient/validation/validationSchemas";
import { LikesFilter, LikesResult } from "../repositories/types/data";
import { patientAuthRepository } from "@/patient/auth/repositories";
import { LikesResponse } from "./types/data";
import { buildSortByRating } from "@/patient/utils/utils";

const buildResult = (like: LikesResult): LikesResponse => {
  const likeClone = structuredClone(like);

  const address = getMainAddressOrFirst(like.doctor.user.address);

  deleteProps(likeClone.doctor, ["userId"]);
  keepProps(likeClone.doctor.user, ["name", "surname"]);
  if (likeClone.doctor.stats) {
    keepProps(likeClone.doctor.stats, ["rating"]);
  }
  if (address) {
    deleteProps(address, ["userId", "id"]);
    address.info = address.info ?? "";
  }

  return {
    id: likeClone.id,
    createdAt: likeClone.createdAt,
    doctor: {
      ...likeClone.doctor,
      degreeAfter: likeClone.doctor.degreeAfter ?? "",
      user: {
        ...likeClone.doctor.user,
        address,
      },
      stats: likeClone.doctor.stats ?? {
        rating: 0,
      },
    },
  };
};

const createLiked = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(likedRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const liked = await patientLikedRepository.create(request.params.doctorId, patient.value.id);
  if (liked.isErr) {
    handleRepositoryErrors(liked.error, res);
    return;
  }

  const result = buildResult(liked.value);

  res.status(201).send(result);
};

const readLiked = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(readLikedRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const filter: LikesFilter = {
    doctor: {
      user: {
        ...buildFullnameSearch(request.query),
        deletedAt: null,
      },
      focus: request.query.focus,
    },
    patientId: patient.value.id,
  };

  const resultPagination = await checkPagination(patientLikedRepository.count, filter, request.query, res);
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

  const likedMany = await patientLikedRepository.readMany(filter, params);
  if (likedMany.isErr) {
    handleRepositoryErrors(likedMany.error, res);
    return;
  }

  const result = likedMany.value.map((liked) => buildResult(liked));

  res.status(200).send({
    likes: result,
    pagination: resultPagination,
  });
};

const deleteLiked = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const patient = await patientAuthRepository.readByUserId(user.id);
  if (patient.isErr) {
    handleRepositoryErrors(new NotFoundError(), res);
    return;
  }

  const request = await parseRequest(likedRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await patientLikedRepository.remove(request.params.doctorId, patient.value.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

export const patientLikedController = {
  createLiked,
  readLiked,
  deleteLiked,
};
