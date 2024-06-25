import type { Request, Response } from "express";
import { type ZodSchema, type ZodTypeDef } from "zod";
import { fromZodError } from "zod-validation-error";
import bcrypt from "bcrypt";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { Address, UserType } from "@prisma/client";
import {
  Pagination,
  ReadPaginated,
  CountCallback,
  Optional,
  PaginationParams,
  FullnameSearch,
  FullnameOptional,
} from "@/types/generic";
import { HashedPassword, PrismaSortByAppointment, SortByAppointmentParams, TimeFilterParams } from "@/types/data";
import { userLoginRepository } from "@/user/login/repositories";
import { DivideByDate, SortByAppointments, SortOrder } from "@/types/enum";
import { StartTimeFilter } from "@/doctor/appointments/repositories/types/data";
import { UserLogin } from "@/user/login/repositories/types/data";

const SALT_ROUNDS = 10;
export const DEFAULT_LIMIT = 10;
export const DEFAULT_PAGE = 0;

export class NotFoundError extends Error {}
export class InternalError extends Error {}
export class CredentialsError extends Error {}
export class BadRequestError extends Error {}

export const handleRepositoryErrors = (e: Error, res: Response): void => {
  if (e instanceof PrismaClientKnownRequestError) {
    switch (e.code) {
      case "P2025":
      case "P2001":
        res.status(404).send();
        return;
      case "P2002":
      case "P2003":
      case "P2004":
        res.status(409).send();
        return;
      default:
        res.status(500).send();
        return;
    }
  }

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
  skip: Math.max(0, pagination.page - 1) * pagination.limit,
  take: pagination.limit,
});

export const hashPassword = async (password: string): Promise<HashedPassword> => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const hashedPassword = await bcrypt.hash(password, salt);

  return {
    salt,
    password: hashedPassword,
  };
};

/**
 * Hashes gotPassword with dbPassword's salt and compares if they match
 *
 * @param dbPassword password and salt received from the database
 * @param gotPassword password received from the user
 */
export const checkPassword = async (dbPassword: HashedPassword, gotPassword: string): Promise<boolean> => {
  const hashedPassword = await bcrypt.hash(gotPassword, dbPassword.salt);
  return hashedPassword === dbPassword.password;
};

/**
 * Checks if the limit is valid (or uses default) then fetches number of elements to calculate pages
 * Page will be 0 if there is not enough pages
 * Sends error if there is a problem
 *
 * @param filter should filter out the result your don't want to count
 * @param pagination requested pagination
 * @param res Response for handling errors
 * @returns Pagination if successful, undefined otherwise (errors will be handled)
 */
export const checkPagination = async <T>(
  callback: CountCallback<T>,
  filter: T,
  pagination: Partial<ReadPaginated>,
  res: Response,
): Promise<Optional<Pagination>> => {
  let limit = DEFAULT_LIMIT;
  if (pagination.limit) {
    limit = pagination.limit;
  }

  const count = await callback(filter);
  if (count.isErr) {
    handleRepositoryErrors(count.error, res);
    return undefined;
  }

  const total = Math.max(Math.ceil(count.value / limit), 1);
  let page = pagination.page ?? 1;
  if (page < 1 || page > total) {
    page = 1;
  }

  return {
    total,
    page,
  };
};

export const buildReadPagination = (data: PaginationParams): ReadPaginated => {
  let limit = DEFAULT_LIMIT;
  let page = DEFAULT_PAGE;

  if (data.limit) {
    limit = data.limit;
  }

  if (data.page) {
    page = data.page;
  }

  return {
    limit,
    page,
  };
};

/**
 * Looks for userId in session, it should be there if the user successfuly logged in
 * Based on the userId fetches User and Login, if password is also supplied checks if it's the correct one
 *
 * @param req
 * @param password
 * @returns User if successful authenticated, undefined otherwise
 */
export const authenticateUser = async (req: Request, password: Optional<string>): Promise<Optional<UserLogin>> => {
  if (!req.session.userId) {
    return undefined;
  }

  const user = await userLoginRepository.readUserLogin(req.session.userId);
  if (user.isErr || !user.value.login) {
    return undefined;
  }

  if (password) {
    const dbPassword = {
      salt: user.value.login.salt,
      password: user.value.login.password,
    };

    if (!(await checkPassword(dbPassword, password))) {
      return undefined;
    }
  }

  return user.value;
};

type TimeDay = {
  start: Date;
  end: Date;
};

export const getStartEndOfDay = (date: Date): TimeDay => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 99);

  return { start, end };
};

export const buildTimeFilter = (data: TimeFilterParams): StartTimeFilter => {
  if (data.date === undefined) {
    return undefined;
  }

  if (data.divide) {
    if (data.divide === DivideByDate.BEFORE) {
      return {
        startTime: {
          lte: data.date,
        },
      };
    }

    return {
      startTime: {
        gte: data.date,
      },
    };
  }

  const timeDay = getStartEndOfDay(data.date);
  return {
    startTime: {
      gte: timeDay.start,
      lte: timeDay.end,
    },
  };
};

export const buildSortByAppointment = (data: SortByAppointmentParams, userType: UserType): PrismaSortByAppointment => {
  const order = data.order ?? SortOrder.desc;
  if (data.sort === undefined) {
    return {
      startTime: order,
    };
  }

  if (data.sort === SortByAppointments.name || data.sort === SortByAppointments.surname) {
    return {
      [userType.toLowerCase()]: {
        user: {
          [data.sort]: order,
        },
      },
    };
  }

  if (data.sort === SortByAppointments.serviceName) {
    return {
      service: {
        [data.sort]: order,
      },
    };
  }

  return {
    [data.sort]: order,
  };
};

export const buildFullnameSearch = (params: FullnameOptional): FullnameSearch => ({
  name: params.name ? { contains: params.name, mode: "insensitive" } : undefined,
  surname: params.surname ? { contains: params.surname, mode: "insensitive" } : undefined,
});

export const deleteProps = <T extends Object>(data: T, propsToDelete: string[]) => {
  Object.keys(data).forEach((prop) => {
    if (propsToDelete.includes(prop)) {
      // eslint-disable-next-line no-param-reassign
      delete (data as { [key: string]: any })[prop];
    }
  });
};

export const keepProps = <T extends Object>(data: T, propsToKeep: string[]) => {
  Object.keys(data).forEach((prop) => {
    if (propsToKeep.includes(prop) === false) {
      // eslint-disable-next-line no-param-reassign
      delete (data as { [key: string]: any })[prop];
    }
  });
};

export const getMainAddressOrFirst = (addresses: Address[]): Optional<Address> => {
  if (addresses.length === 0) {
    return undefined;
  }

  const mainAddress = addresses.find((address) => address.isMain === true);
  return mainAddress ?? addresses[0];
};
