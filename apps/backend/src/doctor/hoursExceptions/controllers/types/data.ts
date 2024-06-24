import { OpeningHoursException } from "@prisma/client";

export type HoursExcResult = Omit<OpeningHoursException, "doctorId">[];
