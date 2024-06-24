import { Request, Response } from "express";
import { profilePictureRepository } from "../repositories/index";
import { CredentialsError, authenticateUser, handleRepositoryErrors, parseRequest } from "@/utils/utils";
import { profilePictureRequestSchema, readProfilePitureRequestSchema } from "@/user/validation/validationSchemas";

const uploadProfilePicture = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined || user.login === null) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(profilePictureRequestSchema, req, res);
  if (request === null) {
    return;
  }

  if (user.id !== request.params.userId) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const { file } = request;
  if (file === undefined) {
    res.status(400).send("No file uploaded.");
    return;
  }

  const result = await profilePictureRepository.upload(file, request.params.userId);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }
  res.status(200).send();
};

const deleteProfilePicture = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined || user.login === null) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(readProfilePitureRequestSchema, req, res);
  if (request === null) {
    return;
  }

  if (user.id !== request.params.userId) {
    handleRepositoryErrors(new CredentialsError(), res);
    return;
  }

  const result = await profilePictureRepository.remove(request.params.userId);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }
  res.status(200).send();
};

const getProfilePicture = async (req: Request, res: Response) => {
  const request = await parseRequest(readProfilePitureRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const file = await profilePictureRepository.read(request.params.userId);
  if (file.isErr) {
    handleRepositoryErrors(file.error, res);
    return;
  }
  res.status(200).send(file.value);
};

export const profilePictureController = {
  uploadProfilePicture,
  deleteProfilePicture,
  getProfilePicture,
};
