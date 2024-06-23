import { Result } from "@badrap/result";
import streamToArray from "stream-to-array";
import { minio } from "../../../client";
import { ProfilePictureResult } from "./types/data";

export const read = async (userId: number): ProfilePictureResult => {
  const bucket: string = "profile-pictures";
  try {
    const dataStream = await minio.getObject(bucket, `${userId}/profile_picture.jpeg`);

    const chunks: Buffer[] = await streamToArray(dataStream);
    const buffer = Buffer.concat(chunks);

    return Result.ok(buffer);
  } catch (err) {
    return Result.err(err as Error);
  }
};
