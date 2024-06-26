import { Result } from "@badrap/result";
import { minio } from "../../../client";
import { ProfilePictureResult } from "./types/data";

export const getUrl = async (userId: number): ProfilePictureResult => {
  const bucket: string = "profile-pictures";
  try {
    const url = await minio.presignedGetObject(bucket, `${userId}/profile_picture.jpeg`);

    return Result.ok(url);
  } catch (err) {
    return Result.err(err as Error);
  }
};
