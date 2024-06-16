import type { Request, Response } from "express";
import type { ZodSchema, ZodTypeDef } from "zod";
import { fromZodError } from "zod-validation-error";
import { ReadPaginated } from "@/types/generic";

export class NotFoundError extends Error {}
export class InternalError extends Error {}
export class CredentialsError extends Error {}
export class BadRequestError extends Error {}

export const handleRepositoryErrors = (e: Error, res: Response): void => {
  if (e instanceof NotFoundError) {
    const response: Error = {
      name: e.name || "NotFoundError",
      message: e.message || "Entity not found",
    };

    res.status(404).send(response);
  } else if (e instanceof BadRequestError) {
    res.status(400).send({
      name: e.name || "BadRequestError",
      message: e.message || "Unexpected values in request.",
    });
  } else if (e instanceof CredentialsError) {
    res.status(401).send({
      name: e.name || "CredentialsError",
      message: e.message || "Did not receive sessionId.",
    });
  } else if (e instanceof InternalError) {
    res.status(500).send({
      name: e.name || "InternalError",
      message: e.message || "Something went wrong on our side.",
    });
  } else {
    res.status(500).send({
      name: "UnknownError",
      message: "Something went wrong.",
    });
  }
};

export const parseRequest = async <Output, Def extends ZodTypeDef = ZodTypeDef, Input = Output>(
  schema: ZodSchema<Output, Def, Input>,
  req: Request,
  res: Response,
): Promise<Output | null> => {
  const parsedRequest = await schema.safeParseAsync(req);

  if (!parsedRequest.success) {
    const error = fromZodError(parsedRequest.error);
    const errorResponse: Error = {
      name: "ValidationError",
      message: error.message,
    };
    res.status(400).send(errorResponse);
    return null;
  }

  return parsedRequest.data;
};

export type PrismaPagination = {
  skip: number;
  take: number;
};

export const calculatePagination = (pagination: ReadPaginated): PrismaPagination => ({
  skip: (pagination.page - 1) * pagination.limit,
  take: pagination.limit,
});
