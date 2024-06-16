import { DoctorStats } from "@prisma/client";
import { DbResult } from "../../../../types/generic";

export type StatsResult = DbResult<DoctorStats>;

export type StatsCreate = Omit<DoctorStats, "id">;
export type StatsUpdate = Partial<StatsCreate>;
