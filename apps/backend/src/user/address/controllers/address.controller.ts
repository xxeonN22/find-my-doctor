import { Request, Response } from "express";
import { userAddressRepository } from "../repositories";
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
import { AddressCreate, AddressFilter } from "../repositories/types/data";
import {
  createAddressRequestSchema,
  readAddressRequestSchemas,
  updateAddressRequestSchema,
} from "@/user/validation/validationSchemas";
import { SortOrder } from "@/types/enum";
import { AddressResponse } from "./types/data";

const createAddresses = async (req: Request, res: Response) => {
  const request = await parseRequest(createAddressRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const data: AddressCreate = request.body.map((body) => ({
    userId: user.id,
    ...body,
    info: body.info ?? null,
  }));

  const addresses = await userAddressRepository.createMany(data);
  if (addresses.isErr) {
    handleRepositoryErrors(addresses.error, res);
    return;
  }

  res.status(201).send(addresses.value);
};

const readAddresses = async (req: Request, res: Response) => {
  const request = await parseRequest(readAddressRequestSchemas, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const filter: AddressFilter = {
    userId: user.id,
    isMain: request.query.main ?? undefined,
  };

  const resultPagination = await checkPagination(userAddressRepository.count, filter, request.query, res);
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

  const addresses = await userAddressRepository.readMany(params, filter);
  if (addresses.isErr) {
    handleRepositoryErrors(addresses.error, res);
    return;
  }

  const addressesResponse: AddressResponse = addresses.value;
  res.status(200).send({
    addresses: addressesResponse,
    pagination: resultPagination,
  });
};

const updateAddresses = async (req: Request, res: Response) => {
  const request = await parseRequest(updateAddressRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const updateResult = await userAddressRepository.updateMany(request.body);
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
  const addresses = await userAddressRepository.readMany(params, filter);
  if (addresses.isErr) {
    handleRepositoryErrors(addresses.error, res);
    return;
  }

  res.status(200).send(addresses.value);
};

const deleteAddresses = async (req: Request, res: Response) => {
  const request = await parseRequest(deleteRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const userId = await authenticateUser(req, undefined);
  if (!userId) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
    return;
  }

  const hours = await userAddressRepository.removeMany(request.query);
  if (hours.isErr) {
    handleRepositoryErrors(hours.error, res);
    return;
  }

  res.status(200).send(hours.value);
};

export const userAddressController = {
  createAddresses,
  readAddresses,
  updateAddresses,
  deleteAddresses,
};
