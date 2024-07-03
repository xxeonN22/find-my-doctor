import { Request, Response } from "express";
import { userLoginRepository } from "../repositories";
import {
  CredentialsError,
  authenticateUser,
  checkPassword,
  handleRepositoryErrors,
  hashPassword,
  keepProps,
  parseRequest,
} from "@/utils/utils";
import { loginRequestSchema, updateLoginRequestSchema } from "@/user/validation/validationSchemas";
import { LoginUpdateData } from "../repositories/types/data";

export const userRead = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined || user.login === null) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const result = await userLoginRepository.readUserLogin(user.id);
  if (result.isErr) {
    handleRepositoryErrors(result.error, res);
    return;
  }

  if (result.value.login) {
    keepProps(result.value.login, ["username", "userId"]);
  }

  const response = {
    ...result.value.login,
    userType: req.session.userType,
  };

  res.status(200).send(response);
};

export const userLogin = async (req: Request, res: Response) => {
  const request = await parseRequest(loginRequestSchema, req, res);
  if (!request) {
    return;
  }

  const login = await userLoginRepository.read(request.body.username);
  if (login.isErr) {
    handleRepositoryErrors(login.error, res);
    return;
  }

  const dbPassword = {
    salt: login.value.salt,
    password: login.value.password,
  };

  if (!(await checkPassword(dbPassword, request.body.password))) {
    handleRepositoryErrors(new CredentialsError("Incorrect password"), res);
    return;
  }

  const user = await userLoginRepository.readUserLogin(login.value.userId);
  if (user.isErr) {
    handleRepositoryErrors(user.error, res);
    return;
  }

  req.session.userId = login.value.userId;
  req.session.userType = user.value.userType;

  res.status(201).json({
    userId: login.value.userId,
    userType: user.value.userType,
    userCredentials: {
      firstName: user.value.name,
      lastName: user.value.surname,
    },
    userName: login.value.username,
  });
};

export const userLoginUpdate = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (user === undefined || user.login === null) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const request = await parseRequest(updateLoginRequestSchema, req, res);
  if (!request) {
    return;
  }

  if (!(await checkPassword(user.login, request.body.password))) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  const data: LoginUpdateData = {
    username: request.body.newUsername,
  };

  if (request.body.newPassword) {
    const hashedPassword = await hashPassword(request.body.newPassword);
    data.password = hashedPassword.password;
    data.salt = hashedPassword.salt;
  }

  await userLoginRepository.update(data, user.id);

  res.status(200).send();
};

export const userLogout = async (req: Request, res: Response) => {
  const user = await authenticateUser(req, undefined);
  if (!user) {
    handleRepositoryErrors(new CredentialsError("Could not authenticate user"), res);
    return;
  }

  req.session.userId = undefined;

  res.status(200).send();
};

export const userLoginController = {
  userRead,
  userLogin,
  userLoginUpdate,
};
