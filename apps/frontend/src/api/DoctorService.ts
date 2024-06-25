/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class DoctorService {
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
   * Fetches contacts of logged in `user`
   * @param order Sort order
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns contacts
   * @throws ApiError
   */
  public static getContacts(
    order?: "asc" | "desc",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    contacts: Array<
      {
        id: number;
      } & (({
        kind?: "PHONE" | "EMAIL";
      } & Record<string, any>) &
        ({
          kind?: "PHONE" | "EMAIL";
        } & {
          contact?: string;
          description?: string;
        }) &
        Record<string, any>)
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/{user}/contacts",
      query: {
        order: order,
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
   * Creates contacts for logged in `user`
   * @param requestBody
   * @returns any Contacts successfuly created, returns created contacts
   * @throws ApiError
   */
  public static postContacts(
    requestBody: Array<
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
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & (({
        kind?: "PHONE" | "EMAIL";
      } & Record<string, any>) &
        ({
          kind?: "PHONE" | "EMAIL";
        } & {
          contact?: string;
          description?: string;
        }) &
        Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "POST",
      url: "/{user}/contacts",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates contacts for logged in `user`
   * @param requestBody
   * @returns any Contacts successfuly updated, returns updated contacts
   * @throws ApiError
   */
  public static putContacts(
    requestBody: Array<
      {
        id: number;
      } & ({
        kind?: "PHONE" | "EMAIL";
      } & {
        contact?: string;
        description?: string;
      })
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & (({
        kind?: "PHONE" | "EMAIL";
      } & Record<string, any>) &
        ({
          kind?: "PHONE" | "EMAIL";
        } & {
          contact?: string;
          description?: string;
        }) &
        Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/{user}/contacts",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Contacts with some of the Ids not found, the rest were updated. Returns updated contacts`,
      },
    });
  }
  /**
   * Fetches addresses of logged in `user`
   * @param main Only fetch main address or fetch every address except the main
   * @param order Sort order
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns addresses
   * @throws ApiError
   */
  public static getAddresses(
    main?: boolean,
    order?: "asc" | "desc",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    addresses: Array<
      {
        id: number;
      } & ({
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & Record<string, any>)
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/{user}/addresses",
      query: {
        main: main,
        order: order,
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
   * Creates addresses for logged in `user`
   * @param requestBody
   * @returns any Addresses successfuly created, returns created addresses
   * @throws ApiError
   */
  public static postAddresses(
    requestBody: Array<
      {
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & Record<string, any>
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "POST",
      url: "/{user}/addresses",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates addresses for logged in `user`
   * @param requestBody
   * @returns any Addresses successfuly updated, returns updated addresses
   * @throws ApiError
   */
  public static putAddresses(
    requestBody: Array<
      {
        id: number;
      } & {
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      }
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/{user}/addresses",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Addresses with some of the Ids not found, the rest were updated, returns updated addresses`,
      },
    });
  }
  /**
   * Deletes addresses for logged in `user`
   * @param requestBody
   * @throws ApiError
   */
  public static postAddressesDelete(requestBody: { ids: Array<number> }): CancelablePromise<void> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/{user}/addresses/delete",
      body: requestBody,
      mediaType: "application/json",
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
  /**
   * Fetches personal details of logged in doctor
   * @returns any Returns personal details
   * @throws ApiError
   */
  public static getDoctor(): CancelablePromise<
    {
      id: number;
    } & (({
      degreeBefore?: string;
      degreeAfter?: string;
    } & Record<string, any>) & {
      focus: string;
      user: {
        name?: string;
        surname?: string;
      } & Record<string, any>;
      stats?: {
        rating: number;
      };
    })
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates personal details of logged in doctor
   * @param requestBody
   * @returns any Successfuly updated personal details, returns updated personal details
   * @throws ApiError
   */
  public static putDoctor(requestBody: {
    doctor?: ({
      degreeBefore?: string;
      degreeAfter?: string;
    } & Record<string, any>) & {
      focus?: string;
    };
    user?: {
      name?: string;
      surname?: string;
    } & Record<string, any>;
    login: {
      password: string;
    };
  }): CancelablePromise<
    ({
      degreeBefore?: string;
      degreeAfter?: string;
    } & Record<string, any>) & {
      focus: string;
      user: {
        name?: string;
        surname?: string;
      } & Record<string, any>;
    }
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/doctor",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Deletes logged in doctor
   * @param requestBody
   * @returns any Doctor successfuly deleted
   * @throws ApiError
   */
  public static postDoctorDelete(requestBody: { password: string }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Fetches opening hours of logged in doctor
   * @returns any Returns opening hours
   * @throws ApiError
   */
  public static getDoctorHours(): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        day?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      } & Record<string, any>) &
        ({
          from?: string;
          to?: string;
        } & Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/hours",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Creates opening hours for doctor
   * **NOTE** If there is a collision in days, the opening hours for those days will be overwritten instead
   *
   * @param requestBody
   * @returns any Successfuly created opening hours
   * @throws ApiError
   */
  public static postDoctorHours(
    requestBody: Array<
      ({
        day?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      } & Record<string, any>) & {
        from?: string;
        to?: string;
      }
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        day?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      } & Record<string, any>) &
        ({
          from?: string;
          to?: string;
        } & Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/hours",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates opening hours
   * @param requestBody
   * @returns any Successfuly updated opening hours
   * @throws ApiError
   */
  public static putDoctorHours(
    requestBody: Array<
      {
        id: number;
      } & ({
        day?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      } & Record<string, any>) &
        ({
          from?: string;
          to?: string;
        } & Record<string, any>)
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        day?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      } & Record<string, any>) &
        ({
          from?: string;
          to?: string;
        } & Record<string, any>)
    >
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/doctor/hours",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Deletes opening hours
   * @param requestBody
   * @returns any Successfuly deleted opening hours
   * @throws ApiError
   */
  public static postDoctorHoursDelete(requestBody: { ids: Array<number> }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/hours/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Fetches opening hours exceptions of logged in doctor
   * @param history Fetches also past exceptions
   * @param order Sort order
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns opening hours exceptions
   * @throws ApiError
   */
  public static getDoctorHoursExceptions(
    history?: boolean,
    order?: "asc" | "desc",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    exceptions: Array<
      {
        id: number;
      } & (({
        from?: string;
        to?: string;
      } & {
        date: string;
      }) &
        ({
          from?: string;
          to?: string;
        } & Record<string, any>))
    >;
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/doctor/hours/exceptions",
      query: {
        history: history,
        order: order,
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
   * Creates opening hours exceptions for doctor
   * **NOTE** If there is a collision on given dates, the exceptions for those days will be overwritten instead
   *
   * @param requestBody
   * @returns any Successfuly created exceptions
   * @throws ApiError
   */
  public static postDoctorHoursExceptions(
    requestBody: Array<
      {
        from?: string;
        to?: string;
      } & {
        date: string;
      }
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        from?: string;
        to?: string;
      } & {
        date: string;
      })
    >
  > {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/hours/exceptions",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates opening hours exceptions
   * @param requestBody
   * @returns any Successfuly updated opening hours
   * @throws ApiError
   */
  public static putDoctorHoursExceptions(
    requestBody: Array<
      {
        id: number;
      } & ({
        from?: string;
        to?: string;
      } & {
        date: string;
      })
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        from?: string;
        to?: string;
      } & {
        date: string;
      })
    >
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/doctor/hours/exceptions",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Exceptions with some of the Ids not found, the rest were updated`,
      },
    });
  }
  /**
   * Deletes opening hours
   * @param requestBody
   * @returns any Successfuly deleted opening hours
   * @throws ApiError
   */
  public static postDoctorHoursExceptionsDelete(requestBody: { ids: Array<number> }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/hours/exceptions/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Exceptions with some of the Ids not found, the rest were deleted`,
      },
    });
  }
  /**
   * Fetches appointments of currently logged in doctor
   * @param order Sort order
   * @param sort Sort by this field, default is startTime descending
   * @param date Either returns only elements on this date or can be paired with `before` or `after`
   * @param divide Returns only elements `before` or `after` set date, usage without date does not alter results
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @param service Fetch only appointments that have this service id
   * @returns any Returns requested appointments
   * @throws ApiError
   */
  public static getDoctorAppointments(
    order?: "asc" | "desc",
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt",
    date?: string,
    divide?: "before" | "after",
    page?: number,
    limit?: number,
    service?: number,
  ): CancelablePromise<{
    appointments: Array<
      {
        id: number;
      } & ({
        startTime?: string;
        endTime?: string;
        met?: boolean;
        notes?: string;
      } & Record<string, any>) &
        ({
          createdAt: string;
          updatedAt: string;
        } & {
          deletedAt?: string;
        }) & {
          service: {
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
            });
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
      url: "/doctor/appointments",
      query: {
        order: order,
        sort: sort,
        date: date,
        divide: divide,
        page: page,
        limit: limit,
        service: service,
      },
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates appointments
   * @param requestBody
   * @returns any Successfuly updated appointments
   * @throws ApiError
   */
  public static putDoctorAppointments(
    requestBody: Array<
      {
        id: number;
      } & {
        startTime?: string;
        endTime?: string;
        met?: boolean;
        notes?: string;
      } & {
        serviceId?: number;
      }
    >,
  ): CancelablePromise<
    Array<
      {
        id: number;
      } & ({
        startTime?: string;
        endTime?: string;
        met?: boolean;
        notes?: string;
      } & Record<string, any>) &
        ({
          createdAt: string;
          updatedAt: string;
        } & {
          deletedAt?: string;
        }) & {
          service: {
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
            });
          patient: {
            user: {
              name?: string;
              surname?: string;
            } & Record<string, any>;
          };
        }
    >
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/doctor/appointments",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Deletes appointments
   * Either use one or the other, otherwise `ids` will be preffered
   * @param requestBody
   * @returns any Successfuly deleted appointments
   * @throws ApiError
   */
  public static postDoctorAppointmentsDelete(requestBody: {
    ids?: Array<number>;
    date?: string;
  }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/appointments/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Fetches services of logged in doctor
   * @param order Sort order
   * @param sort Sort by selected field, default is createdAt descending
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns services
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
      url: "/doctor/services",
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
  /**
   * Creates services for logged in doctor
   * @param requestBody
   * @returns any Returns created services
   * @throws ApiError
   */
  public static postDoctorServices(
    requestBody: Array<
      {
        serviceName?: string;
        duration?: number;
        description?: string;
      } & Record<string, any>
    >,
  ): CancelablePromise<
    Array<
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
    >
  > {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/services",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Updates services for logged in doctor
   * @param requestBody
   * @returns any Returns updated services
   * @throws ApiError
   */
  public static putDoctorServices(
    requestBody: Array<
      {
        id: number;
      } & {
        serviceName?: string;
        duration?: number;
        description?: string;
      }
    >,
  ): CancelablePromise<
    Array<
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
    >
  > {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/doctor/services",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Services with some of the Ids found, the rest were updated`,
      },
    });
  }
  /**
   * Deletes services of logged in doctor
   * @param requestBody
   * @returns any Services successfuly updated
   * @throws ApiError
   */
  public static postDoctorServicesDelete(requestBody: { ids: Array<number> }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/doctor/services/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Services with some of the Ids not found, the rest were deleted`,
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
  /**
   * Get public data of doctor by id
   * @returns any Returns public data of the doctor
   * @throws ApiError
   */
  public static getDoctor1(): CancelablePromise<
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
  public static getDoctorHours1(): CancelablePromise<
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
  public static getDoctorHoursExceptions1(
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
  public static getDoctorServices1(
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
  public static getDoctorRatings1(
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
