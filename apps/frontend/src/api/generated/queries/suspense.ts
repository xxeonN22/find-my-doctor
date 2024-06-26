// generated with @7nohe/openapi-react-query-codegen@1.4.1

import { UseQueryOptions, useSuspenseQuery } from "@tanstack/react-query";
import {
  AppointmentService,
  AuthService,
  CdnService,
  DataService,
  DoctorPrivateService,
  DoctorPublicService,
  DoctorService,
  PatientService,
  RatingService,
  SearchService,
} from "../requests/services.gen";
import * as Common from "./common";
/**
 * Fetches `username` of logged in user
 * @returns unknown Returns username
 * @throws ApiError
 */
export const useAuthServiceGetLoginSuspense = <
  TData = Common.AuthServiceGetLoginDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseAuthServiceGetLoginKeyFn(queryKey),
    queryFn: () => AuthService.getLogin() as TData,
    ...options,
  });
/**
 * Fetches contacts of logged in `user`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns contacts
 * @throws ApiError
 */
export const usePatientServiceGetContactsSuspense = <
  TData = Common.PatientServiceGetContactsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetContactsKeyFn({ limit, order, page }, queryKey),
    queryFn: () => PatientService.getContacts({ limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches addresses of logged in `user`
 * @param data The data for the request.
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns addresses
 * @throws ApiError
 */
export const usePatientServiceGetAddressesSuspense = <
  TData = Common.PatientServiceGetAddressesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    main,
    order,
    page,
  }: {
    limit?: number;
    main?: boolean;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetAddressesKeyFn({ limit, main, order, page }, queryKey),
    queryFn: () => PatientService.getAddresses({ limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Get personal details of currently logged in patient
 * @returns unknown Returns personal details of the patient
 * @throws ApiError
 */
export const usePatientServiceGetPatientSuspense = <
  TData = Common.PatientServiceGetPatientDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetPatientKeyFn(queryKey),
    queryFn: () => PatientService.getPatient() as TData,
    ...options,
  });
/**
 * Fetches patient's appointments with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is startTime descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.date Either returns only elements on this date or can be paired with `before` or `after`
 * @param data.divide Returns only elements `before` or `after` set date, usage without date does not alter results
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested appointments
 * @throws ApiError
 */
export const usePatientServiceGetPatientAppointmentsSuspense = <
  TData = Common.PatientServiceGetPatientAppointmentsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    divide,
    limit,
    name,
    order,
    page,
    sort,
    surname,
  }: {
    date?: string;
    divide?: "before" | "after";
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt";
    surname?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetPatientAppointmentsKeyFn(
      { date, divide, limit, name, order, page, sort, surname },
      queryKey,
    ),
    queryFn: () =>
      PatientService.getPatientAppointments({ date, divide, limit, name, order, page, sort, surname }) as TData,
    ...options,
  });
/**
 * Fetches appointment by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns appointment
 * @throws ApiError
 */
export const usePatientServiceGetPatientAppointmentsByIdSuspense = <
  TData = Common.PatientServiceGetPatientAppointmentsByIdDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetPatientAppointmentsByIdKeyFn({ id }, queryKey),
    queryFn: () => PatientService.getPatientAppointmentsById({ id }) as TData,
    ...options,
  });
/**
 * Fetches patient's ratings with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested ratings
 * @throws ApiError
 */
export const usePatientServiceGetPatientRatingsSuspense = <
  TData = Common.PatientServiceGetPatientRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    name,
    order,
    page,
    sort,
    surname,
  }: {
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
    surname?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetPatientRatingsKeyFn({ limit, name, order, page, sort, surname }, queryKey),
    queryFn: () => PatientService.getPatientRatings({ limit, name, order, page, sort, surname }) as TData,
    ...options,
  });
/**
 * Fetches rating by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns rating
 * @throws ApiError
 */
export const usePatientServiceGetPatientRatingsByIdSuspense = <
  TData = Common.PatientServiceGetPatientRatingsByIdDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetPatientRatingsByIdKeyFn({ id }, queryKey),
    queryFn: () => PatientService.getPatientRatingsById({ id }) as TData,
    ...options,
  });
/**
 * Fetches patient's liked doctors with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.focus Focus of the doctor
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns liked doctors paginated
 * @throws ApiError
 */
export const usePatientServiceGetPatientLikesSuspense = <
  TData = Common.PatientServiceGetPatientLikesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    focus,
    limit,
    name,
    order,
    page,
    sort,
    surname,
  }: {
    focus?: string;
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
    surname?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetPatientLikesKeyFn(
      { focus, limit, name, order, page, sort, surname },
      queryKey,
    ),
    queryFn: () => PatientService.getPatientLikes({ focus, limit, name, order, page, sort, surname }) as TData,
    ...options,
  });
/**
 * Fetches contacts of logged in `user`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns contacts
 * @throws ApiError
 */
export const useDoctorServiceGetContactsSuspense = <
  TData = Common.DoctorServiceGetContactsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetContactsKeyFn({ limit, order, page }, queryKey),
    queryFn: () => DoctorService.getContacts({ limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches addresses of logged in `user`
 * @param data The data for the request.
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns addresses
 * @throws ApiError
 */
export const useDoctorServiceGetAddressesSuspense = <
  TData = Common.DoctorServiceGetAddressesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    main,
    order,
    page,
  }: {
    limit?: number;
    main?: boolean;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetAddressesKeyFn({ limit, main, order, page }, queryKey),
    queryFn: () => DoctorService.getAddresses({ limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Fetches personal details of logged in doctor
 * @returns unknown Returns personal details
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorSuspense = <
  TData = Common.DoctorServiceGetDoctorDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorKeyFn(queryKey),
    queryFn: () => DoctorService.getDoctor() as TData,
    ...options,
  });
/**
 * Fetches opening hours of logged in doctor
 * @returns unknown Returns opening hours
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorHoursSuspense = <
  TData = Common.DoctorServiceGetDoctorHoursDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorHoursKeyFn(queryKey),
    queryFn: () => DoctorService.getDoctorHours() as TData,
    ...options,
  });
/**
 * Fetches opening hours exceptions of logged in doctor
 * @param data The data for the request.
 * @param data.history Fetches also past exceptions
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns opening hours exceptions
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorHoursExceptionsSuspense = <
  TData = Common.DoctorServiceGetDoctorHoursExceptionsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    history,
    limit,
    order,
    page,
  }: {
    history?: boolean;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorHoursExceptionsKeyFn({ history, limit, order, page }, queryKey),
    queryFn: () => DoctorService.getDoctorHoursExceptions({ history, limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches appointments of currently logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is startTime descending
 * @param data.date Either returns only elements on this date or can be paired with `before` or `after`
 * @param data.divide Returns only elements `before` or `after` set date, usage without date does not alter results
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @param data.service Fetch only appointments that have this service name
 * @returns unknown Returns requested appointments
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorAppointmentsSuspense = <
  TData = Common.DoctorServiceGetDoctorAppointmentsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    divide,
    limit,
    order,
    page,
    service,
    sort,
  }: {
    date?: string;
    divide?: "before" | "after";
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    service?: number;
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorAppointmentsKeyFn(
      { date, divide, limit, order, page, service, sort },
      queryKey,
    ),
    queryFn: () => DoctorService.getDoctorAppointments({ date, divide, limit, order, page, service, sort }) as TData,
    ...options,
  });
/**
 * Fetches services of logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by selected field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns services
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorServicesSuspense = <
  TData = Common.DoctorServiceGetDoctorServicesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
    sort,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "serviceName" | "createdAt" | "duration";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorServicesKeyFn({ limit, order, page, sort }, queryKey),
    queryFn: () => DoctorService.getDoctorServices({ limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches ratings of logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns ratings
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorRatingsSuspense = <
  TData = Common.DoctorServiceGetDoctorRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
    sort,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorRatingsKeyFn({ limit, order, page, sort }, queryKey),
    queryFn: () => DoctorService.getDoctorRatings({ limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Get public data of doctor by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns public data of the doctor
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdKeyFn({ id }, queryKey),
    queryFn: () => DoctorService.getDoctorById({ id }) as TData,
    ...options,
  });
/**
 * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns current opening hours with exceptions
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdHoursSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdHoursDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursKeyFn({ id }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdHours({ id }) as TData,
    ...options,
  });
/**
 * Fetches current opening hours exceptions of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns current opening hours exceptions, from today onward
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdHoursExceptionsSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdHoursExceptionsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    order,
    page,
  }: {
    id: number;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursExceptionsKeyFn({ id, limit, order, page }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdHoursExceptions({ id, limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @param data.id
 * @returns string Returns requested timeslots
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdTimeslotsSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdTimeslotsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    id,
  }: {
    date: string;
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdTimeslotsKeyFn({ date, id }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdTimeslots({ date, id }) as TData,
    ...options,
  });
/**
 * Fetches available services of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.order Sort order
 * @param data.sort Sort by selected field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested services
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdServicesSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdServicesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    order,
    page,
    sort,
  }: {
    id: number;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "serviceName" | "createdAt" | "duration";
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdServicesKeyFn({ id, limit, order, page, sort }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdServices({ id, limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches addresses of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested addresses
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdAddressesSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdAddressesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    main,
    order,
    page,
  }: {
    id: number;
    limit?: number;
    main?: boolean;
    order?: "asc" | "desc";
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdAddressesKeyFn({ id, limit, main, order, page }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdAddresses({ id, limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Fetches contacts of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested contacts
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdContactsSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdContactsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    page,
  }: {
    id: number;
    limit?: number;
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdContactsKeyFn({ id, limit, page }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdContacts({ id, limit, page }) as TData,
    ...options,
  });
/**
 * Fetches available ratings of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested ratings
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdRatingsSuspense = <
  TData = Common.DoctorServiceGetDoctorByIdRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    order,
    page,
    sort,
  }: {
    id: number;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdRatingsKeyFn({ id, limit, order, page, sort }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdRatings({ id, limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches doctors with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is rating descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.focus Focus of the doctor
 * @param data.state State in doctor's address info
 * @param data.city City in doctor's address info
 * @param data.street Street name in doctor's address info
 * @param data.zip Zip code in doctor's address info
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested doctors with their main address (or whichever is the first if main one does not exist)
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorSearchSuspense = <
  TData = Common.DoctorServiceGetDoctorSearchDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    city,
    focus,
    limit,
    name,
    order,
    page,
    sort,
    state,
    street,
    surname,
    zip,
  }: {
    city?: string;
    focus?: string;
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "rating" | "focus";
    state?: string;
    street?: string;
    surname?: string;
    zip?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorSearchKeyFn(
      { city, focus, limit, name, order, page, sort, state, street, surname, zip },
      queryKey,
    ),
    queryFn: () =>
      DoctorService.getDoctorSearch({
        city,
        focus,
        limit,
        name,
        order,
        page,
        sort,
        state,
        street,
        surname,
        zip,
      }) as TData,
    ...options,
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const useDoctorServiceGetDataFocusSuspense = <
  TData = Common.DoctorServiceGetDataFocusDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDataFocusKeyFn(queryKey),
    queryFn: () => DoctorService.getDataFocus() as TData,
    ...options,
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const useDoctorServiceGetDataCitySuspense = <
  TData = Common.DoctorServiceGetDataCityDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDataCityKeyFn(queryKey),
    queryFn: () => DoctorService.getDataCity() as TData,
    ...options,
  });
/**
 * Fetches contacts of logged in `user`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns contacts
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetContactsSuspense = <
  TData = Common.DoctorPrivateServiceGetContactsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetContactsKeyFn({ limit, order, page }, queryKey),
    queryFn: () => DoctorPrivateService.getContacts({ limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches addresses of logged in `user`
 * @param data The data for the request.
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns addresses
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetAddressesSuspense = <
  TData = Common.DoctorPrivateServiceGetAddressesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    main,
    order,
    page,
  }: {
    limit?: number;
    main?: boolean;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetAddressesKeyFn({ limit, main, order, page }, queryKey),
    queryFn: () => DoctorPrivateService.getAddresses({ limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Fetches personal details of logged in doctor
 * @returns unknown Returns personal details
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorSuspense = <
  TData = Common.DoctorPrivateServiceGetDoctorDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorKeyFn(queryKey),
    queryFn: () => DoctorPrivateService.getDoctor() as TData,
    ...options,
  });
/**
 * Fetches opening hours of logged in doctor
 * @returns unknown Returns opening hours
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorHoursSuspense = <
  TData = Common.DoctorPrivateServiceGetDoctorHoursDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorHoursKeyFn(queryKey),
    queryFn: () => DoctorPrivateService.getDoctorHours() as TData,
    ...options,
  });
/**
 * Fetches opening hours exceptions of logged in doctor
 * @param data The data for the request.
 * @param data.history Fetches also past exceptions
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns opening hours exceptions
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorHoursExceptionsSuspense = <
  TData = Common.DoctorPrivateServiceGetDoctorHoursExceptionsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    history,
    limit,
    order,
    page,
  }: {
    history?: boolean;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorHoursExceptionsKeyFn({ history, limit, order, page }, queryKey),
    queryFn: () => DoctorPrivateService.getDoctorHoursExceptions({ history, limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches appointments of currently logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is startTime descending
 * @param data.date Either returns only elements on this date or can be paired with `before` or `after`
 * @param data.divide Returns only elements `before` or `after` set date, usage without date does not alter results
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @param data.service Fetch only appointments that have this service name
 * @returns unknown Returns requested appointments
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorAppointmentsSuspense = <
  TData = Common.DoctorPrivateServiceGetDoctorAppointmentsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    divide,
    limit,
    order,
    page,
    service,
    sort,
  }: {
    date?: string;
    divide?: "before" | "after";
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    service?: number;
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorAppointmentsKeyFn(
      { date, divide, limit, order, page, service, sort },
      queryKey,
    ),
    queryFn: () =>
      DoctorPrivateService.getDoctorAppointments({ date, divide, limit, order, page, service, sort }) as TData,
    ...options,
  });
/**
 * Fetches services of logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by selected field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns services
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorServicesSuspense = <
  TData = Common.DoctorPrivateServiceGetDoctorServicesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
    sort,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "serviceName" | "createdAt" | "duration";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorServicesKeyFn({ limit, order, page, sort }, queryKey),
    queryFn: () => DoctorPrivateService.getDoctorServices({ limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches ratings of logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns ratings
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorRatingsSuspense = <
  TData = Common.DoctorPrivateServiceGetDoctorRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
    sort,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorRatingsKeyFn({ limit, order, page, sort }, queryKey),
    queryFn: () => DoctorPrivateService.getDoctorRatings({ limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches patient's appointments with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is startTime descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.date Either returns only elements on this date or can be paired with `before` or `after`
 * @param data.divide Returns only elements `before` or `after` set date, usage without date does not alter results
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested appointments
 * @throws ApiError
 */
export const useAppointmentServiceGetPatientAppointmentsSuspense = <
  TData = Common.AppointmentServiceGetPatientAppointmentsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    divide,
    limit,
    name,
    order,
    page,
    sort,
    surname,
  }: {
    date?: string;
    divide?: "before" | "after";
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt";
    surname?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseAppointmentServiceGetPatientAppointmentsKeyFn(
      { date, divide, limit, name, order, page, sort, surname },
      queryKey,
    ),
    queryFn: () =>
      AppointmentService.getPatientAppointments({ date, divide, limit, name, order, page, sort, surname }) as TData,
    ...options,
  });
/**
 * Fetches appointment by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns appointment
 * @throws ApiError
 */
export const useAppointmentServiceGetPatientAppointmentsByIdSuspense = <
  TData = Common.AppointmentServiceGetPatientAppointmentsByIdDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseAppointmentServiceGetPatientAppointmentsByIdKeyFn({ id }, queryKey),
    queryFn: () => AppointmentService.getPatientAppointmentsById({ id }) as TData,
    ...options,
  });
/**
 * Fetches appointments of currently logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is startTime descending
 * @param data.date Either returns only elements on this date or can be paired with `before` or `after`
 * @param data.divide Returns only elements `before` or `after` set date, usage without date does not alter results
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @param data.service Fetch only appointments that have this service name
 * @returns unknown Returns requested appointments
 * @throws ApiError
 */
export const useAppointmentServiceGetDoctorAppointmentsSuspense = <
  TData = Common.AppointmentServiceGetDoctorAppointmentsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    divide,
    limit,
    order,
    page,
    service,
    sort,
  }: {
    date?: string;
    divide?: "before" | "after";
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    service?: number;
    sort?: "name" | "surname" | "serviceName" | "startTime" | "endTime" | "createdAt";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseAppointmentServiceGetDoctorAppointmentsKeyFn(
      { date, divide, limit, order, page, service, sort },
      queryKey,
    ),
    queryFn: () =>
      AppointmentService.getDoctorAppointments({ date, divide, limit, order, page, service, sort }) as TData,
    ...options,
  });
/**
 * Fetches patient's ratings with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested ratings
 * @throws ApiError
 */
export const useRatingServiceGetPatientRatingsSuspense = <
  TData = Common.RatingServiceGetPatientRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    name,
    order,
    page,
    sort,
    surname,
  }: {
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
    surname?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseRatingServiceGetPatientRatingsKeyFn({ limit, name, order, page, sort, surname }, queryKey),
    queryFn: () => RatingService.getPatientRatings({ limit, name, order, page, sort, surname }) as TData,
    ...options,
  });
/**
 * Fetches rating by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns rating
 * @throws ApiError
 */
export const useRatingServiceGetPatientRatingsByIdSuspense = <
  TData = Common.RatingServiceGetPatientRatingsByIdDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseRatingServiceGetPatientRatingsByIdKeyFn({ id }, queryKey),
    queryFn: () => RatingService.getPatientRatingsById({ id }) as TData,
    ...options,
  });
/**
 * Fetches ratings of logged in doctor
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns ratings
 * @throws ApiError
 */
export const useRatingServiceGetDoctorRatingsSuspense = <
  TData = Common.RatingServiceGetDoctorRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    limit,
    order,
    page,
    sort,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseRatingServiceGetDoctorRatingsKeyFn({ limit, order, page, sort }, queryKey),
    queryFn: () => RatingService.getDoctorRatings({ limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Get public data of doctor by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns public data of the doctor
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdKeyFn({ id }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorById({ id }) as TData,
    ...options,
  });
/**
 * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns current opening hours with exceptions
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdHoursSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdHoursDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
  }: {
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdHoursKeyFn({ id }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdHours({ id }) as TData,
    ...options,
  });
/**
 * Fetches current opening hours exceptions of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns current opening hours exceptions, from today onward
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdHoursExceptionsSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdHoursExceptionsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    order,
    page,
  }: {
    id: number;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdHoursExceptionsKeyFn({ id, limit, order, page }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdHoursExceptions({ id, limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @param data.id
 * @returns string Returns requested timeslots
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdTimeslotsSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdTimeslotsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    id,
  }: {
    date: string;
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdTimeslotsKeyFn({ date, id }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdTimeslots({ date, id }) as TData,
    ...options,
  });
/**
 * Fetches available services of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.order Sort order
 * @param data.sort Sort by selected field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested services
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdServicesSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdServicesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    order,
    page,
    sort,
  }: {
    id: number;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "serviceName" | "createdAt" | "duration";
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdServicesKeyFn({ id, limit, order, page, sort }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdServices({ id, limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches addresses of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested addresses
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdAddressesSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdAddressesDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    main,
    order,
    page,
  }: {
    id: number;
    limit?: number;
    main?: boolean;
    order?: "asc" | "desc";
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdAddressesKeyFn({ id, limit, main, order, page }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdAddresses({ id, limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Fetches contacts of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested contacts
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdContactsSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdContactsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    page,
  }: {
    id: number;
    limit?: number;
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdContactsKeyFn({ id, limit, page }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdContacts({ id, limit, page }) as TData,
    ...options,
  });
/**
 * Fetches available ratings of doctor with id `id`
 * @param data The data for the request.
 * @param data.id
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested ratings
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDoctorByIdRatingsSuspense = <
  TData = Common.DoctorPublicServiceGetDoctorByIdRatingsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    order,
    page,
    sort,
  }: {
    id: number;
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "createdAt" | "rating";
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdRatingsKeyFn({ id, limit, order, page, sort }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdRatings({ id, limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDataFocusSuspense = <
  TData = Common.DoctorPublicServiceGetDataFocusDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDataFocusKeyFn(queryKey),
    queryFn: () => DoctorPublicService.getDataFocus() as TData,
    ...options,
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDataCitySuspense = <
  TData = Common.DoctorPublicServiceGetDataCityDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDataCityKeyFn(queryKey),
    queryFn: () => DoctorPublicService.getDataCity() as TData,
    ...options,
  });
/**
 * Fetches doctors with optional filters and ordering
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is rating descending
 * @param data.name Name of the doctor
 * @param data.surname Surname of the doctor
 * @param data.focus Focus of the doctor
 * @param data.state State in doctor's address info
 * @param data.city City in doctor's address info
 * @param data.street Street name in doctor's address info
 * @param data.zip Zip code in doctor's address info
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested doctors with their main address (or whichever is the first if main one does not exist)
 * @throws ApiError
 */
export const useSearchServiceGetDoctorSearchSuspense = <
  TData = Common.SearchServiceGetDoctorSearchDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    city,
    focus,
    limit,
    name,
    order,
    page,
    sort,
    state,
    street,
    surname,
    zip,
  }: {
    city?: string;
    focus?: string;
    limit?: number;
    name?: string;
    order?: "asc" | "desc";
    page?: number;
    sort?: "name" | "surname" | "rating" | "focus";
    state?: string;
    street?: string;
    surname?: string;
    zip?: string;
  } = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseSearchServiceGetDoctorSearchKeyFn(
      { city, focus, limit, name, order, page, sort, state, street, surname, zip },
      queryKey,
    ),
    queryFn: () =>
      SearchService.getDoctorSearch({
        city,
        focus,
        limit,
        name,
        order,
        page,
        sort,
        state,
        street,
        surname,
        zip,
      }) as TData,
    ...options,
  });
/**
 * Fetch profile picture of user
 * @param data The data for the request.
 * @param data.userId
 * @returns string Returns profile picture data
 * @throws ApiError
 */
export const useCdnServiceGetUserByUserIdProfilePictureSuspense = <
  TData = Common.CdnServiceGetUserByUserIdProfilePictureDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    userId,
  }: {
    userId: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseCdnServiceGetUserByUserIdProfilePictureKeyFn({ userId }, queryKey),
    queryFn: () => CdnService.getUserByUserIdProfilePicture({ userId }) as TData,
    ...options,
  });
/**
 * Fetches available valid values of an enum `name` and it's translation in `locale`
 * **NOTE**: For `locale` use IETF BCP 47 language tags (e.g. for Slovak locale use sk_SK)
 *
 * @returns unknown Returns enum values with translation
 * @throws ApiError
 */
export const useDataServiceGetDataEnumByNameByLocaleSuspense = <
  TData = Common.DataServiceGetDataEnumByNameByLocaleDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDataServiceGetDataEnumByNameByLocaleKeyFn(queryKey),
    queryFn: () => DataService.getDataEnumByNameByLocale() as TData,
    ...options,
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const useDataServiceGetDataFocusSuspense = <
  TData = Common.DataServiceGetDataFocusDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDataServiceGetDataFocusKeyFn(queryKey),
    queryFn: () => DataService.getDataFocus() as TData,
    ...options,
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const useDataServiceGetDataCitySuspense = <
  TData = Common.DataServiceGetDataCityDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseDataServiceGetDataCityKeyFn(queryKey),
    queryFn: () => DataService.getDataCity() as TData,
    ...options,
  });
