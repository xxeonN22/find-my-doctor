import { DoctorService } from "@prisma/client";

export type ServiceResponse = Omit<DoctorService, "doctorId" | "deletedAt">[];
