/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class AuthService {
  /**
   * Fetches `username` of logged in users
   * @returns any Returns username
   * @throws ApiError
   */
  public static getLogin(): CancelablePromise<
    {
      username?: string;
    } & Record<string, any>
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/{user}/login",
      errors: {
        400: `Bad request`,
        401: `Provided login credentials did not match any registered user`,
      },
    });
  }
  /**
   * Login as `user` type, for example to log in as patient `/patient/login`
   * @param requestBody
   * @returns any User successfuly logged in and session Id was created
   * @throws ApiError
   */
  public static postLogin(
    requestBody: {
      username: string;
    } & {
      password: string;
    },
  ): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/{user}/login",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Provided login credentials did not match any registered user`,
      },
    });
  }
  /**
   * Update login credentials for user of type `user`
   * @param requestBody
   * @returns any Successfuly updated login credentials
   * @throws ApiError
   */
  public static putLogin(
    requestBody: {
      password: string;
    } & {
      newPassword?: string;
      newUsername?: string;
    },
  ): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/{user}/login",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Wrong password`,
      },
    });
  }
  /**
   * Register new patient
   * @param requestBody
   * @returns any Doctor successfuly registered and session Id was created
   * @throws ApiError
   */
  public static postPatientRegister(requestBody: {
    login: {
      username: string;
    } & {
      password: string;
    };
    user: {
      name?: string;
      surname?: string;
    } & Record<string, any>;
    contacts: Array<
      ({
        kind?: "PHONE" | "EMAIL";
      } & Record<string, any>) &
        ({
          kind?: "PHONE" | "EMAIL";
        } & {
          contact?: string;
          description?: string;
        }) &
        Record<string, any>
    >;
  }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/patient/register",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        409: `Username already registered for different user`,
      },
    });
  }
  /**
   * Register new Doctor
   * @param requestBody
   * @returns any Doctor successfuly registered and session Id was created
   * @throws ApiError
   */
  public static postDoctorRegister(requestBody: {
    doctor?: ({
      degreeBefore?: string;
      degreeAfter?: string;
    } & Record<string, any>) & {
      focus: string;
    };
    login: {
      username: string;
    } & {
      password: string;
    };
    user: {
      name?: string;
      surname?: string;
    } & Record<string, any>;
    address: {
      state?: string;
      city?: string;
      street?: string;
      zip?: string;
      isMain?: boolean;
      info?: string;
    } & Record<string, any>;
    contacts: Array<
      ({
        kind?: "PHONE" | "EMAIL";
      } & Record<string, any>) &
        ({
          kind?: "PHONE" | "EMAIL";
        } & {
          contact?: string;
          description?: string;
        }) &
        Record<string, any>
    >;
  }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/register",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        409: `Username already registered for different user`,
      },
    });
  }
}
