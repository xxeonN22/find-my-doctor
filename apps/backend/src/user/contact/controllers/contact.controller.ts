import { Request, Response } from "express";
import { userContactRepository } from "../repositories";
import {
  CredentialsError,
  authenticateUser,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import { deleteRequestSchema } from "@/doctor/validation/validationSchemas";
import { ContactCreate } from "../repositories/types/data";
import {
  createContactRequestSchema,
  readContactRequestSchema,
  updateContactRequestSchema,
} from "@/user/validation/validationSchemas";
import { SortOrder } from "@/types/enum";
import { ContactResponse } from "./types/data";

const createContacts = async (req: Request, res: Response) => {
  const request = await parseRequest(createContactRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const data: ContactCreate = request.body.map((body) => ({
    userId: user.id,
    ...body,
    description: body.description ?? null,
  }));

  const contacts = await userContactRepository.createMany(data);
  if (contacts.isErr) {
    handleRepositoryErrors(contacts.error, res);
    return;
  }

  res.status(201).send(contacts.value);
};

const readContacts = async (req: Request, res: Response) => {
  const request = await parseRequest(readContactRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const filter = {
    id: user.id,
  };
  const resultPagination = await checkPagination(userContactRepository.count, filter, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: {
        id: request.query.order ?? SortOrder.desc,
      },
    },
    pagination: calculatePagination(readPagination),
  };

  const contacts = await userContactRepository.readMany(params, filter);
  if (contacts.isErr) {
    handleRepositoryErrors(contacts.error, res);
    return;
  }

  const contactResponse: ContactResponse = contacts.value;
  res.status(200).send({
    addresses: contactResponse,
    pagination: resultPagination,
  });
};

const updateContacts = async (req: Request, res: Response) => {
  const request = await parseRequest(updateContactRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const updateResult = await userContactRepository.updateMany(request.body);
  if (updateResult.isErr) {
    handleRepositoryErrors(updateResult.error, res);
    return;
  }

  const params = {
    sort: {
      orderBy: {
        id: SortOrder.asc,
      },
    },
  };

  const filter = {
    id: {
      in: request.body.map((body) => body.id),
    },
  };
  const contacts = await userContactRepository.readMany(params, filter);
  if (contacts.isErr) {
    handleRepositoryErrors(contacts.error, res);
    return;
  }

  res.status(200).send(contacts.value);
};

const deleteContacts = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const userId = await authenticateUser(req, undefined);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const result = await userContactRepository.removeMany(request.query);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  res.status(200).send();
};

export const userContactController = {
  createContacts,
  readContacts,
  updateContacts,
  deleteContacts,
};
