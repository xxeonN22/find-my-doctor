import { Result } from "@badrap/result";
import { minio } from "../../../client";
import { GenericResult } from "../../../types/generic";

export const upload = async (file: any, userId: number): GenericResult => {
  const bucket: string = "profile-pictures";
  try {
    const exists = await minio.bucketExists(bucket);
    if (!exists) {
      await minio.makeBucket(bucket);
    }

    const metaData = {
      "Content-Type": "image/jpeg",
    };

    minio.putObject(bucket, `${userId}/profile_picture.jpeg`, file.buffer, file.size, metaData);

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
