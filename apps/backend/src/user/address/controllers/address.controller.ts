import { Request, Response } from "express";
import { userAddressRepository } from "../repositories";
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
import { AddressCreate, AddressFilter } from "../repositories/types/data";
import {
  createAddressRequestSchema,
  readAddressRequestSchema,
  updateAddressRequestSchema,
} from "@/user/validation/validationSchemas";
import { SortOrder } from "@/types/enum";
import { paramIdRequestSchema } from "@/doctor/validation/validationSchemas";

const createAddresses = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(createAddressRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const data: AddressCreate = request.body.map((body) => ({
    userId: user.id,
    ...body,
    isMain: body.isMain ?? false,
    info: body.info ?? null,
  }));

  const addresses = await userAddressRepository.createMany(data);
  if (addresses.isErr) {
    handleRepositoryErrors(addresses.error, res);
    return;
  }

  addresses.value.forEach((address) => {
    deleteProps(address, ["userId"]);
  });

  res.status(201).send(addresses.value);
};

const readAddresses = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(readAddressRequestSchema, req, res);
  if (request === null) {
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

  addresses.value.forEach((address) => {
    deleteProps(address, ["userId"]);
  });

  res.status(200).send({
    addresses: addresses.value,
    pagination: resultPagination,
  });
};

const updateAddresses = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(updateAddressRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const addresses = await userAddressRepository.updateMany(request.body, user.id);
  if (addresses.isErr) {
    handleRepositoryErrors(addresses.error, res);
    return;
  }

  addresses.value.forEach((address) => {
    deleteProps(address, ["userId"]);
  });

  res.status(200).send(addresses.value);
};

const deleteAddress = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(paramIdRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const hours = await userAddressRepository.remove(request.params.id, user.id);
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
  deleteAddress,
};
