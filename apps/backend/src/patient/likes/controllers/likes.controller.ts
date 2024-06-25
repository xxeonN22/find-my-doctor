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
import { LikesFilter } from "../repositories/types/data";
import { patientAuthRepository } from "@/patient/auth/repositories";
import { LikesResponse } from "./types/data";
import { buildSortByRating } from "@/patient/utils/utils";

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

  const address = getMainAddressOrFirst(liked.value.doctor.user.address);

  deleteProps(liked.value.doctor, ["userId"]);
  keepProps(liked.value.doctor.user, ["name", "surname"]);
  if (liked.value.doctor.stats) {
    keepProps(liked.value.doctor.stats, ["rating"]);
  }
  if (address) {
    deleteProps(address, ["userId", "id"]);
  }

  const response: LikesResponse = {
    id: liked.value.id,
    createdAt: liked.value.createdAt,
    doctor: {
      ...liked.value.doctor,
      user: {
        ...liked.value.doctor.user,
        address,
      },
      stats: liked.value.doctor.stats ?? {
        rating: 0,
      },
    },
  };

  res.status(201).send(response);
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

  const response: LikesResponse[] = [];
  likedMany.value.forEach((liked) => {
    const address = getMainAddressOrFirst(liked.doctor.user.address);

    deleteProps(liked.doctor, ["userId"]);
    keepProps(liked.doctor.user, ["name", "surname"]);
    if (liked.doctor.stats) {
      keepProps(liked.doctor.stats, ["rating"]);
    }
    if (address) {
      deleteProps(address, ["userId", "id"]);
    }

    response.push({
      id: liked.id,
      createdAt: liked.createdAt,
      doctor: {
        ...liked.doctor,
        user: {
          ...liked.doctor.user,
          address,
        },
        stats: liked.doctor.stats ?? {
          rating: 0,
        },
      },
    });
  });

  res.status(200).send({
    likes: response,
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

export const patientAppointmentsController = {
  createLiked,
  readLiked,
  deleteLiked,
};
