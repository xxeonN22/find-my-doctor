import { Login, User } from "@prisma/client";
import { DbResult } from "@/types/generic";

export type UserIdResult = DbResult<number>;

export type LoginUpdate = {
  username?: string;
};

export type Password = {
  salt: string;
  password: string;
};

export type PasswordOptional = {
  salt?: string;
  password?: string;
};

export type LoginResult = DbResult<Password>;

export type LoginUpdateData = LoginUpdate & PasswordOptional;

export type LoginUpdateResult = DbResult<Omit<Login, "id" | "userId">>;

export type UserLoginResult = DbResult<
  User & {
    login: Login | null;
  }
>;
