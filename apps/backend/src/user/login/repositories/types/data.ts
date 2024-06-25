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

export type PasswordOptional = Partial<Password>;

export type LoginResult = DbResult<Login>;

export type LoginUpdateData = LoginUpdate & PasswordOptional;

export type LoginUpdateResult = DbResult<Omit<Login, "id" | "userId">>;

export type UserLogin = User & {
  login: Login | null;
};

export type UserLoginResult = DbResult<UserLogin>;
