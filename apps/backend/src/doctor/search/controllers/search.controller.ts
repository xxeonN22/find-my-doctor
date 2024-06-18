import { Request, Response } from "express";
import { searchRequestSchema } from "@/doctor/validation/validationSchemas";
import {
  buildReadPagination,
  calculatePagination,
  checkPagination,
  handleRepositoryErrors,
  parseRequest,
} from "@/utils/utils";
import { SearchFilter } from "../repositories/types/data";
import { doctorSearchRepository } from "../repositories";
import { buildSortBySearch } from "@/doctor/utils/utils";
import { SearchResponse } from "./types/data";

const searchDoctors = async (req: Request, res: Response) => {
  const request = await parseRequest(searchRequestSchema, req, res);
  if (request === null) {
    return;
  }

  const filter: SearchFilter = {
    user: {
      name: request.query.name,
      surname: request.query.surname,
      address: {
        some: {
          state: request.query.state,
          city: request.query.city,
          zip: request.query.zip,
        },
      },
      deletedAt: null,
    },
    focus: request.query.focus,
  };

  const resultPagination = await checkPagination(doctorSearchRepository.count, filter, request.query, res);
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

  const doctors = await doctorSearchRepository.readMany(filter, params);
  if (doctors.isErr) {
    handleRepositoryErrors(doctors.error, res);
    return;
  }

  const doctorsResponse: SearchResponse = doctors.value.map((doctor) => ({
    ...doctor,
    user: {
      ...doctor.user,
      address: {
        ...doctor.user.address[0],
      },
    },
  }));

  res.status(200).send({
    appointments: doctorsResponse,
    pagination: resultPagination,
  });
};

export const doctorSearchController = {
  searchDoctors,
};
