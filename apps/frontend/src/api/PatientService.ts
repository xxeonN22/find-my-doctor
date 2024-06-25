/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class PatientService {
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
   * Get personal details of currently logged in patient
   * @returns any Returns personal details of the patient
   * @throws ApiError
   */
  public static getPatient(): CancelablePromise<{
    name?: string;
    surname?: string;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/patient",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Update personal details of currently logged in patient
   * @param requestBody
   * @returns any Data were successfuly updated, returns updated data
   * @throws ApiError
   */
  public static putPatient(requestBody: {
    login: {
      password: string;
    };
    user?: {
      name?: string;
      surname?: string;
    };
  }): CancelablePromise<{
    name?: string;
    surname?: string;
  }> {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/patient",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Deletes logged in patient
   * @param requestBody
   * @returns any Patient successfuly deleted
   * @throws ApiError
   */
  public static postPatientDelete(requestBody: { password: string }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/patient/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Fetches patient's appointments with optional filters and ordering
   * @param order Sort order
   * @param sort Sort by this field, default is startTime descending
   * @param name Name of the doctor
   * @param surname Surname of the doctor
   * @param date Either returns only elements on this date or can be paired with `before` or `after`
   * @param divide Returns only elements `before` or `after` set date, usage without date does not alter results
   * @param page Which page should be fetched, first page is used if out of range or not supplied
   * @param limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
   * @returns any Returns requested appointments
   * @throws ApiError
   */
  public static getPatientAppointments(
    order?: "asc" | "desc",
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt",
    name?: string,
    surname?: string,
    date?: string,
    divide?: "before" | "after",
    page?: number,
    limit?: number,
  ): CancelablePromise<{
    appointments: Array<
      {
        id: number;
      } & (({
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
        })) & {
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
    pagination: {
      page?: number;
      total?: number;
    } & Record<string, any>;
  }> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/patient/appointments",
      query: {
        order: order,
        sort: sort,
        name: name,
        surname: surname,
        date: date,
        divide: divide,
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
   * Creates appointment with doctor
   * @param requestBody
   * @returns any Appointment successfuly created
   * @throws ApiError
   */
  public static postPatientAppointments(
    requestBody: {
      doctorId: number;
      serviceId: number;
    } & {
      startTime?: string;
      endTime?: string;
      met?: boolean;
      notes?: string;
    } & Record<string, any>,
  ): CancelablePromise<
    {
      id: number;
    } & (({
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
      })) & {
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
      url: "/patient/appointments",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
      },
    });
  }
  /**
   * Deletes multiple appointments by id
   * @param requestBody
   * @returns any Appointments successfuly deleted
   * @throws ApiError
   */
  public static postPatientAppointmentsDelete(requestBody: { ids: Array<number> }): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/patient/appointments/delete",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Appointments with some of the Ids not found, the rest were deleted`,
      },
    });
  }
  /**
   * Fetches appointment by id
   * @returns any Returns appointment
   * @throws ApiError
   */
  public static getPatientAppointments1(): CancelablePromise<
    {
      id: number;
    } & (({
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
      })) & {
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
      url: "/patient/appointments/{id}",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Appointment with this Id not found`,
      },
    });
  }
  /**
   * Deletes appointment by id
   * @returns any Appointment successfuly deleted
   * @throws ApiError
   */
  public static deletePatientAppointments(): CancelablePromise<any> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/patient/appointments/{id}",
      errors: {
        400: `Bad request`,
        401: `Did not receive session Id, could not authenticate user`,
        404: `Appointment with this Id not found`,
      },
    });
  }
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
   * Creates appointment with doctor as a guest
   * @param requestBody
   * @returns any Appointment successfuly created
   * @throws ApiError
   */
  public static postGuestAppointments(
    requestBody: {
      doctorId: number;
      serviceId: number;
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
      patient?: {
        name?: string;
        surname?: string;
      } & Record<string, any>;
    } & {
      startTime?: string;
      endTime?: string;
      met?: boolean;
      notes?: string;
    } & Record<string, any>,
  ): CancelablePromise<
    {
      id: number;
    } & (({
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
      })) & {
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
      url: "/guest/appointments",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad request`,
      },
    });
  }
  /**
   * Fetches appointment by id
   * @returns any Returns appointment
   * @throws ApiError
   */
  public static getGuestAppointments(): CancelablePromise<
    {
      id: number;
    } & (({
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
      })) & {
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
      url: "/guest/appointments/{id}",
      errors: {
        400: `Bad request`,
        404: `Appointment with this Id not found`,
      },
    });
  }
}
