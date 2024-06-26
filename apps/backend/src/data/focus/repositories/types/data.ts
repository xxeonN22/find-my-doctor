import { Doctor } from "@prisma/client";
import { DbResult } from "@/types/generic";

export type FocusResult = DbResult<Doctor[]>;
