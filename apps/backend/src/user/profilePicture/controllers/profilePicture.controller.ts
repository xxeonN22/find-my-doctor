import { Request, Response } from "express";
import { profilePictureRepository } from "../repositories/index";
import { handleRepositoryErrors, parseRequest } from "../../../utils/utils";
import { profilePictureRequestSchema, readProfilePitureRequestSchema } from "../../validation/validationSchemas";

const upoloadProfilePicture = async (req: Request, res: Response) => {
  const request = await parseRequest(profilePictureRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const { file } = request;
  if (!file) {
    res.status(400).send("No file uploaded.");
    return;
  }

  const result = await profilePictureRepository.upload(file, request.params.userId);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }
  res.status(200).send("File uploaded");
};

const deleteProfilePicture = async (req: Request, res: Response) => {
  const request = await parseRequest(readProfilePitureRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await profilePictureRepository.remove(request.params.userId);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }
  res.status(204).send("Profile picture deleted");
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
  upoloadProfilePicture,
  deleteProfilePicture,
  getProfilePicture,
};
