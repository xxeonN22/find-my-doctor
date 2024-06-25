/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class SearchService {
  /**
   * Fetches doctors with optional filters and ordering
   * @param order Sort order
   * @param sort Sort by this field, default is rating descending
   * @param name Name of the doctor
   * @param surname Surname of the doctor
   * @param focus Focus of the doctor
   * @param state State in doctor's address info
   * @param city City in doctor's address info
   * @param street Street name in doctor's address info
   * @param zip Zip code in doctor's address info
   * @returns any Returns requested doctors with their main address
   * @throws ApiError
   */
  public static getDoctorSearch(
    order?: "asc" | "desc",
    sort?: "name" | "surname" | "focus" | "rating",
    name?: string,
    surname?: string,
    focus?: string,
    state?: string,
    city?: string,
    street?: string,
    zip?: string,
  ): CancelablePromise<{
    doctors: Array<
      {
        id: number;
      } & ({
        degreeBefore?: string;
        degreeAfter?: string;
      } & Record<string, any>) & {
          focus: string;
          user: ({
            name?: string;
            surname?: string;
          } & Record<string, any>) & {
            address?: Array<
              {
                state?: string;
                city?: string;
                street?: string;
                zip?: string;
                isMain?: boolean;
                info?: string;
              } & Record<string, any>
            >;
          };
          stats: {
            rating?: number;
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
      url: "/doctor/search",
      query: {
        order: order,
        sort: sort,
        name: name,
        surname: surname,
        focus: focus,
        state: state,
        city: city,
        street: street,
        zip: zip,
      },
      errors: {
        400: `Bad request`,
      },
    });
  }
}
