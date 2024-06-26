import { Request, Response } from "express";
import { userContactRepository } from "../repositories";
import {
  CredentialsError,
  authenticateUser,
  buildReadPagination,
  calculatePagination,
  checkPagination,
  deleteProps,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import {
  createContactRequestSchema,
  readContactRequestSchema,
  updateContactRequestSchema,
} from "@/user/validation/validationSchemas";
import { ContactCreate } from "../repositories/types/data";
import { SortOrder } from "@/types/enum";
import { paramIdRequestSchema } from "@/doctor/validation/validationSchemas";

const createContacts = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const request = await parseRequest(createContactRequestSchema, req, res);
  if (request === null) {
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

  contacts.value.forEach((contact) => {
    deleteProps(contact, ["userId"]);
  });

  res.status(201).send(contacts.value);
};

const readContacts = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(readContactRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const filter = {
    userId: user.id,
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

  contacts.value.forEach((contact) => {
    deleteProps(contact, ["userId"]);
  });

  res.status(200).send({
    contacts: contacts.value,
    pagination: resultPagination,
  });
};

const updateContacts = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(updateContactRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const contacts = await userContactRepository.updateMany(request.body, user.id);
  if (contacts.isErr) {
    handleRepositoryErrors(contacts.error, res);
    return;
  }

  contacts.value.forEach((contact) => {
    deleteProps(contact, ["userId"]);
  });

  res.status(200).send(contacts.value);
};

const deleteContact = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const result = await userContactRepository.remove(request.params.id, user.id);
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
  deleteContact,
};
