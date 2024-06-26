import { Result } from "@badrap/result";
import { minio } from "../../../client";
import { GenericResult } from "../../../types/generic";

export const remove = async (userId: number): GenericResult => {
  const bucket: string = "profile-pictures";
  try {
    const exists = await minio.bucketExists(bucket);
    if (!exists) {
      return Result.ok(true);
    }

    minio.removeObject(bucket, `${userId}/profile_picture.jpeg`);

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
