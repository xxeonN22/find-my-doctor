import { Request, Response } from "express";
import {
  readAddressRequestSchemas,
  readContactRequestSchema,
  searchRequestSchema,
} from "@/doctor/validation/validationSchemas";
import {
  buildReadPagination,
  calculatePagination,
  checkPagination,
  deleteProps,
  handleRepositoryErrors,
  keepProps,
  parseRequest,
  buildFullnameSearch,
  authenticateUser,
  getMainAddressOrFirst,
} from "@/utils/utils";
import { SearchFilter } from "../repositories/types/data";
import { doctorPublicRepository } from "../repositories";
import { buildSortBySearch } from "@/doctor/utils/utils";
import { DoctorAddressFilter, SearchResponse } from "./types/data";
import { userAddressRepository } from "@/user/address/repositories";
import { AddressFilter } from "@/user/address/repositories/types/data";
import { doctorAuthRepository } from "@/doctor/auth/repositories";
import { SortOrder } from "@/types/enum";
import { AddressResponse } from "@/user/address/controllers/types/data";
import { userContactRepository } from "@/user/contact/repositories";
import { ContactFilter } from "@/user/contact/repositories/types/data";
import { ContactResponse } from "@/user/contact/controllers/types/data";
import { patientLikedRepository } from "@/patient/likes/repositories";

const searchDoctors = async (req: Request, res: Response) => {
  const request = await parseRequest(searchRequestSchema, req, res);
  if (request === null) {
    return;
  }

  let some: DoctorAddressFilter = {
    state: request.query.state,
    city: request.query.city,
    zip: request.query.zip,
  };
  if (request.query.state === undefined && request.query.city === undefined && request.query.zip === undefined) {
    some = undefined;
  }

  const filter: SearchFilter = {
    user: {
      ...buildFullnameSearch(request.query),
      address: {
        some,
      },
      deletedAt: null,
    },
    focus: request.query.focus,
  };

  const resultPagination = await checkPagination(doctorPublicRepository.count, filter, request.query, res);
  if (resultPagination === undefined) {
    return;
  }

  const readPagination = buildReadPagination(request.query);

  const params = {
    sort: {
      orderBy: buildSortBySearch(request.query),
    },
    pagination: calculatePagination(readPagination),
  };

  const doctors = await doctorPublicRepository.readDoctors(filter, params);
  if (doctors.isErr) {
    handleRepositoryErrors(doctors.error, res);
    return;
  }

  const patient = await authenticateUser(req, undefined);

  const doctorsResponse: SearchResponse = [];
  // eslint-disable-next-line no-restricted-syntax
  for (const doctor of doctors.value) {
    const doc = structuredClone(doctor);
    deleteProps(doc, ["userId", "user"]);
    const user = structuredClone(doctor.user);
    keepProps(user, ["name", "surname"]);
    if (doc.stats) {
      keepProps(doc.stats, ["rating"]);
    }

    let like = false;
    if (patient) {
      // eslint-disable-next-line no-await-in-loop
      const liked = await patientLikedRepository.read(patient.id, doctor.id);
      like = liked.isOk;
    }

    const address = getMainAddressOrFirst(doctor.user.address);
    if (address) {
      deleteProps(address, ["userId", "id"]);
    }

    doctorsResponse.push({
      ...doc,
      degreeAfter: doc.degreeAfter ?? "",
      user: {
        ...user,
        address,
      },
      stats: doc.stats ?? {
        rating: 0,
      },
      like,
    });
  }

  res.status(200).send({
    doctors: doctorsResponse,
    pagination: resultPagination,
  });
};

const readAddresses = async (req: Request, res: Response) => {
  const request = await parseRequest(readAddressRequestSchemas, req, res);
  if (request === null) {
    return;
  }

  const doctorId = request.params.id;
  const doctor = await doctorAuthRepository.read(doctorId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  const filter: AddressFilter = {
    userId: doctor.value.userId,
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
    deleteProps(address, ["id", "userId"]);
  });

  const addressesResponse: AddressResponse = addresses.value;
  res.status(200).send({
    addresses: addressesResponse,
    pagination: resultPagination,
  });
};

const readContacts = async (req: Request, res: Response) => {
  const request = await parseRequest(readContactRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const doctorId = request.params.id;
  const doctor = await doctorAuthRepository.read(doctorId);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  const filter: ContactFilter = {
    userId: doctor.value.userId,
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
    deleteProps(contact, ["id", "userId"]);
  });

  const contactResponse: ContactResponse = contacts.value;
  res.status(200).send({
    contacts: contactResponse,
    pagination: resultPagination,
  });
};

export const doctorPublicController = {
  searchDoctors,
  readContacts,
  readAddresses,
};
