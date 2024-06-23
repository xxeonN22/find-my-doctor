import { PrismaClient } from "@prisma/client";
import * as Minio from "minio";

export const minio = new Minio.Client({
  endPoint: process.env.MINIO_HOST || "localhost",
  port: 9000,
  useSSL: false,
  accessKey: process.env.MINIO_ROOT_USER || "user",
  secretKey: process.env.MINIO_ROOT_PASSWORD || "examplepassword",
});

const prisma = new PrismaClient();

export default prisma;
