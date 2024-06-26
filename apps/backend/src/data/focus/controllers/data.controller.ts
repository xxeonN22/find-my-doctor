import { Request, Response } from "express";
import { handleRepositoryErrors } from "@/utils/utils";
import { readFocusRepository } from "../repositories";

export const readFocusController = async (_req: Request, res: Response) => {
  const doctors = await readFocusRepository();
  if (doctors.isErr) {
    handleRepositoryErrors(doctors.error, res);
    return;
  }

  const result = doctors.value.map((doctor) => doctor.focus);

  res.status(200).send(result);
};
