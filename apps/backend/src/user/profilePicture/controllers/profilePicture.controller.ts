import { Request, Response } from "express";
import { profilePictureRepository } from "../repositories/index";
import { CredentialsError, authenticateUser, handleRepositoryErrors, parseRequest } from "@/utils/utils";
import { profilePictureRequestSchema, ProfilePitureUrlRequestSchema } from "@/user/validation/validationSchemas";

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

  const request = await parseRequest(ProfilePitureUrlRequestSchema, req, res);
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

const getProfilePictureUrl = async (req: Request, res: Response) => {
  const request = await parseRequest(ProfilePitureUrlRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const file = await profilePictureRepository.getUrl(request.params.userId);
  if (file.isErr) {
    handleRepositoryErrors(file.error, res);
    return;
  }
  res.status(200).send(file.value);
};

export const profilePictureController = {
  uploadProfilePicture,
  deleteProfilePicture,
  getProfilePictureUrl,
};
