/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class DoctorPublicService {
  /**
   * Get public data of doctor by id
   * @returns any Returns public data of the doctor
   * @throws ApiError
   */
  public static getDoctor(): CancelablePromise<
    ({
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
      }) & {
      stats: {
        rating: number;
      };
    }
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}",
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
   * @returns any Returns current opening hours with exceptions
   * @throws ApiError
   */
  public static getDoctorHours(): CancelablePromise<
    Array<
      ({
        day?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      } & Record<string, any>) & {
        from?: string;
        to?: string;
      }
    >
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}/hours",
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches current opening hours exceptions of doctor with id `id`
   * @param order Sort order
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns current opening hours exceptions, from today onward
   * @throws ApiError
   */
  public static getDoctorHoursExceptions(
    order?: "asc" | "desc",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    exceptions: Array<
      {
        from?: string;
        to?: string;
      } & {
        date: string;
      }
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}/hours/exceptions",
      query: {
        order: order,
        page: page,
        limit: limit,
      },
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches currently occupied timeslots of doctor with id `id` on given date
   * @param date Returns only elements that have startTime on this date
   * @returns any Returns requested timeslots
   * @throws ApiError
   */
  public static getDoctorTimeslots(date: string): CancelablePromise<
    Array<
      {
        startTime?: string;
        endTime?: string;
      } & Record<string, any>
    >
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}/timeslots",
      query: {
        date: date,
      },
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches available services of doctor with id `id`
   * @param order Sort order
   * @param sort Sort by selected field, default is createdAt descending
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns requested services
   * @throws ApiError
   */
  public static getDoctorServices(
    order?: "asc" | "desc",
    sort?: "serviceName" | "createdAt" | "duration",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    services: Array<
      {
        id: string;
      } & ({
        serviceName?: string;
        duration?: number;
        description?: string;
      } & Record<string, any>) &
        ({
          createdAt: string;
          updatedAt: string;
        } & {
          deletedAt?: string;
        })
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}/services",
      query: {
        order: order,
        sort: sort,
        page: page,
        limit: limit,
      },
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches addresses of doctor with id `id`
   * @param main Only fetch main address or fetch every address except the main
   * @param order Sort order
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns requested addresses
   * @throws ApiError
   */
  public static getDoctorAddresses(
    main?: boolean,
    order?: "asc" | "desc",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    addresses: Array<
      {
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & Record<string, any>
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}/addresses",
      query: {
        main: main,
        order: order,
        page: page,
        limit: limit,
      },
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches contacts of doctor with id `id`
   * @returns any Returns requested contacts
   * @throws ApiError
   */
  public static getDoctorContacts(): CancelablePromise<{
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
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/{id}/contacts",
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
  /**
   * Fetches available ratings of doctor with id `id`
   * @param order Sort order
   * @param sort Sort by this field, default is createdAt descending
   * @param date Either returns only elements on this date or can be paired with `before` or `after`
   * @param divide Returns only elements `before` or `after` set date, usage without date does not alter results
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns requested ratings
   * @throws ApiError
   */
  public static getDoctorRatings(
    order?: "asc" | "desc",
    sort?: "name" | "surname" | "createdAt" | "rating",
    date?: string,
    divide?: "before" | "after",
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
      url: "/doctor/{id}/ratings",
      query: {
        order: order,
        sort: sort,
        date: date,
        divide: divide,
        page: page,
        limit: limit,
      },
      errors: {
        400: `Bad request`,
        404: `Doctor with id \`id\` does not exist`,
      },
    });
  }
}
