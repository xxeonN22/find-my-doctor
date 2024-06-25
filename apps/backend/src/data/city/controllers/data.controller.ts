import { Request, Response } from "express";
import { handleRepositoryErrors } from "@/utils/utils";
import { readCityRepository } from "../repositories";

export const readCityController = async (_req: Request, res: Response) => {
  const addresses = await readCityRepository();
  if (addresses.isErr) {
    handleRepositoryErrors(addresses.error, res);
    return;
  }

  const result = addresses.value.map((address) => address.city);

  res.status(200).send(result);
};
