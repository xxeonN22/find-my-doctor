/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class AppointmentService {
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
}
