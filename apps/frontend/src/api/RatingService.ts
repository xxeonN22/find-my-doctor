/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class RatingService {
  /**
   * Fetches patient's ratings with optional filters and ordering
   * @param order Sort order
   * @param sort Sort by this field, default is createdAt descending
   * @param name Name of the doctor
   * @param surname Surname of the doctor
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns requested ratings
   * @throws ApiError
   */
  public static getPatientRatings(
    order?: "asc" | "desc",
    sort?: "name" | "surname" | "createdAt" | "rating",
    name?: string,
    surname?: string,
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    ratings: Array<
      {
        id: number;
      } & {
        rating: number;
        text?: string;
      } & {
        createdAt: string;
        updatedAt: string;
      } & {
        doctor: {
          id: number;
        } & ({
          degreeBefore?: string;
          degreeAfter?: string;
        } & Record<string, any>) & {
            focus: string;
            user: {
              name?: string;
              surname?: string;
            } & Record<string, any>;
          };
      }
    >;
    pagination?: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/patient/ratings",
      query: {
        order: order,
        sort: sort,
        name: name,
        surname: surname,
        page: page,
        limit: limit,
      },
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Creates single rating with doctor
   * @param requestBody
   * @returns any Rating successfuly created
   * @throws ApiError
   */
  public static postPatientRatings(
    requestBody: {
      doctorId: number;
    } & {
      rating: number;
      text?: string;
    },
  ): CancelablePromise<
    {
      id: number;
    } & {
      rating: number;
      text?: string;
    } & {
      createdAt: string;
      updatedAt: string;
    } & {
      doctor: {
        id: number;
      } & ({
        degreeBefore?: string;
        degreeAfter?: string;
      } & Record<string, any>) & {
          focus: string;
          user: {
            name?: string;
            surname?: string;
          } & Record<string, any>;
        };
    }
  > {
    return __request(OpenAPI, {
      method: "POST",
      url: "/patient/ratings",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Deletes multiple ratings by id
   * @param requestBody
   * @returns any Ratings successfuly deleted
   * @throws ApiError
   */
  public static postPatientRatingsDelete(requestBody: { ids: Array<number> }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/patient/ratings/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Ratings with some of the Ids not found, the rest were deleted`,
      },
    });
  }
  /**
   * Fetches rating by id
   * @returns any Returns rating
   * @throws ApiError
   */
  public static getPatientRatings1(): CancelablePromise<
    {
      id: number;
    } & {
      rating: number;
      text?: string;
    } & {
      createdAt: string;
      updatedAt: string;
    } & {
      doctor: {
        id: number;
      } & ({
        degreeBefore?: string;
        degreeAfter?: string;
      } & Record<string, any>) & {
          focus: string;
          user: {
            name?: string;
            surname?: string;
          } & Record<string, any>;
        };
    }
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/patient/ratings/{id}",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Rating with this Id not found`,
      },
    });
  }
  /**
   * Updates rating by id
   * @param requestBody
   * @returns any Updates rating by id
   * @throws ApiError
   */
  public static putPatientRatings(requestBody: { rating: number; text?: string }): CancelablePromise<
    {
      id: number;
    } & {
      rating: number;
      text?: string;
    } & {
      createdAt: string;
      updatedAt: string;
    } & {
      doctor: {
        id: number;
      } & ({
        degreeBefore?: string;
        degreeAfter?: string;
      } & Record<string, any>) & {
          focus: string;
          user: {
            name?: string;
            surname?: string;
          } & Record<string, any>;
        };
    }
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/patient/ratings/{id}",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Rating with this Id not found`,
      },
    });
  }
  /**
   * Deletes rating by id
   * @returns any Rating successfuly deleted
   * @throws ApiError
   */
  public static deletePatientRatings(): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/patient/ratings/{id}",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Rating with this Id not found`,
      },
    });
  }
  /**
   * Fetches ratings of logged in doctor
   * @param order Sort order
   * @param sort Sort by this field, default is createdAt descending
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns ratings
   * @throws ApiError
   */
  public static getDoctorRatings(
    order?: "asc" | "desc",
    sort?: "name" | "surname" | "createdAt" | "rating",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    ratings: Array<
      {
        id: number;
      } & {
        rating: number;
        text?: string;
      } & {
        createdAt: string;
        updatedAt: string;
      } & {
        patient: {
          user: {
            name?: string;
            surname?: string;
          } & Record<string, any>;
        };
      }
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/ratings",
      query: {
        order: order,
        sort: sort,
        page: page,
        limit: limit,
      },
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
}
