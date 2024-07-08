// generated with @7nohe/openapi-react-query-codegen@1.4.1

import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from "@tanstack/react-query";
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
export const useAuthServiceGetLogin = <
  TData = Common.AuthServiceGetLoginDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const usePatientServiceGetContacts = <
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
  useQuery<TData, TError>({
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
export const usePatientServiceGetAddresses = <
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
  useQuery<TData, TError>({
    queryKey: Common.UsePatientServiceGetAddressesKeyFn({ limit, main, order, page }, queryKey),
    queryFn: () => PatientService.getAddresses({ limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Get personal details of currently logged in patient
 * @returns unknown Returns personal details of the patient
 * @throws ApiError
 */
export const usePatientServiceGetPatient = <
  TData = Common.PatientServiceGetPatientDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const usePatientServiceGetPatientAppointments = <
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
  useQuery<TData, TError>({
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
export const usePatientServiceGetPatientAppointmentsById = <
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
  useQuery<TData, TError>({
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
export const usePatientServiceGetPatientRatings = <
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
  useQuery<TData, TError>({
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
export const usePatientServiceGetPatientRatingsById = <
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
  useQuery<TData, TError>({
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
export const usePatientServiceGetPatientLikes = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetContacts = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetAddresses = <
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
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetAddressesKeyFn({ limit, main, order, page }, queryKey),
    queryFn: () => DoctorService.getAddresses({ limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Fetches personal details of logged in doctor
 * @returns unknown Returns personal details
 * @throws ApiError
 */
export const useDoctorServiceGetDoctor = <
  TData = Common.DoctorServiceGetDoctorDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorKeyFn(queryKey),
    queryFn: () => DoctorService.getDoctor() as TData,
    ...options,
  });
/**
 * Fetches opening hours of logged in doctor
 * @returns unknown Returns opening hours
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorHours = <
  TData = Common.DoctorServiceGetDoctorHoursDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorHoursExceptions = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorAppointments = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorServices = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorRatings = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorById = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorByIdHours = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorByIdHoursExceptions = <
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
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursExceptionsKeyFn({ id, limit, order, page }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdHoursExceptions({ id, limit, order, page }) as TData,
    ...options,
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @param data.serviceId
 * @param data.id
 * @returns unknown Returns requested timeslots
 * @throws ApiError
 */
export const useDoctorServiceGetDoctorByIdTimeslots = <
  TData = Common.DoctorServiceGetDoctorByIdTimeslotsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    serviceId,
    id,
  }: {
    date: string;
    serviceId: number;
    id: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDoctorByIdTimeslotsKeyFn({ date, serviceId, id }, queryKey),
    queryFn: () => DoctorService.getDoctorByIdTimeslots({ date, serviceId, id }) as TData,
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
export const useDoctorServiceGetDoctorByIdServices = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorByIdAddresses = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorByIdContacts = <
  TData = Common.DoctorServiceGetDoctorByIdContactsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    id,
    limit,
    page,
  }: {
    id?: number;
    limit?: number;
    page?: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorByIdRatings = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDoctorSearch = <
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
  useQuery<TData, TError>({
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
export const useDoctorServiceGetDataFocus = <
  TData = Common.DoctorServiceGetDataFocusDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorServiceGetDataFocusKeyFn(queryKey),
    queryFn: () => DoctorService.getDataFocus() as TData,
    ...options,
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const useDoctorServiceGetDataCity = <
  TData = Common.DoctorServiceGetDataCityDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const useDoctorPrivateServiceGetContacts = <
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
  useQuery<TData, TError>({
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
export const useDoctorPrivateServiceGetAddresses = <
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
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetAddressesKeyFn({ limit, main, order, page }, queryKey),
    queryFn: () => DoctorPrivateService.getAddresses({ limit, main, order, page }) as TData,
    ...options,
  });
/**
 * Fetches personal details of logged in doctor
 * @returns unknown Returns personal details
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctor = <
  TData = Common.DoctorPrivateServiceGetDoctorDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorKeyFn(queryKey),
    queryFn: () => DoctorPrivateService.getDoctor() as TData,
    ...options,
  });
/**
 * Fetches opening hours of logged in doctor
 * @returns unknown Returns opening hours
 * @throws ApiError
 */
export const useDoctorPrivateServiceGetDoctorHours = <
  TData = Common.DoctorPrivateServiceGetDoctorHoursDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const useDoctorPrivateServiceGetDoctorHoursExceptions = <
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
  useQuery<TData, TError>({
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
export const useDoctorPrivateServiceGetDoctorAppointments = <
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
  useQuery<TData, TError>({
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
export const useDoctorPrivateServiceGetDoctorServices = <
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
  useQuery<TData, TError>({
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
export const useDoctorPrivateServiceGetDoctorRatings = <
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
  useQuery<TData, TError>({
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
export const useAppointmentServiceGetPatientAppointments = <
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
  useQuery<TData, TError>({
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
export const useAppointmentServiceGetPatientAppointmentsById = <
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
  useQuery<TData, TError>({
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
export const useAppointmentServiceGetDoctorAppointments = <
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
  useQuery<TData, TError>({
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
export const useRatingServiceGetPatientRatings = <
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
  useQuery<TData, TError>({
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
export const useRatingServiceGetPatientRatingsById = <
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
  useQuery<TData, TError>({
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
export const useRatingServiceGetDoctorRatings = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorById = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorByIdHours = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorByIdHoursExceptions = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorByIdTimeslots = <
  TData = Common.DoctorPublicServiceGetDoctorByIdTimeslotsDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  {
    date,
    id,
    serviceId,
  }: {
    date: string;
    id: number;
    serviceId: number;
  },
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdTimeslotsKeyFn({ date, id, serviceId }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdTimeslots({ date, id, serviceId }) as TData,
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
export const useDoctorPublicServiceGetDoctorByIdServices = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorByIdAddresses = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorByIdContacts = <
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
  useQuery<TData, TError>({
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
export const useDoctorPublicServiceGetDoctorByIdRatings = <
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
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdRatingsKeyFn({ id, limit, order, page, sort }, queryKey),
    queryFn: () => DoctorPublicService.getDoctorByIdRatings({ id, limit, order, page, sort }) as TData,
    ...options,
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDataFocus = <
  TData = Common.DoctorPublicServiceGetDataFocusDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDoctorPublicServiceGetDataFocusKeyFn(queryKey),
    queryFn: () => DoctorPublicService.getDataFocus() as TData,
    ...options,
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const useDoctorPublicServiceGetDataCity = <
  TData = Common.DoctorPublicServiceGetDataCityDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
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
export const useSearchServiceGetDoctorSearch = <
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
  useQuery<TData, TError>({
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
export const useCdnServiceGetUserByUserIdProfilePicture = <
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
  useQuery<TData, TError>({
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
export const useDataServiceGetDataEnumByNameByLocale = <
  TData = Common.DataServiceGetDataEnumByNameByLocaleDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDataServiceGetDataEnumByNameByLocaleKeyFn(queryKey),
    queryFn: () => DataService.getDataEnumByNameByLocale() as TData,
    ...options,
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const useDataServiceGetDataFocus = <
  TData = Common.DataServiceGetDataFocusDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDataServiceGetDataFocusKeyFn(queryKey),
    queryFn: () => DataService.getDataFocus() as TData,
    ...options,
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const useDataServiceGetDataCity = <
  TData = Common.DataServiceGetDataCityDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseDataServiceGetDataCityKeyFn(queryKey),
    queryFn: () => DataService.getDataCity() as TData,
    ...options,
  });
/**
 * Login as `user` type, for example to log in as patient `/patient/login`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown User successfuly logged in and session Id was created
 * @throws ApiError
 */
export const useAuthServicePostLogin = <
  TData = Common.AuthServicePostLoginMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { username: string } & { password: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { username: string } & { password: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => AuthService.postLogin({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Register new patient
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly registered and session Id was created
 * @throws ApiError
 */
export const useAuthServicePostPatientRegister = <
  TData = Common.AuthServicePostPatientRegisterMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          login: { username: string } & { password: string };
          user: { name?: string; surname?: string } & { [key: string]: unknown };
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        login: { username: string } & { password: string };
        user: { name?: string; surname?: string } & { [key: string]: unknown };
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => AuthService.postPatientRegister({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Register new Doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly registered and session Id was created
 * @throws ApiError
 */
export const useAuthServicePostDoctorRegister = <
  TData = Common.AuthServicePostDoctorRegisterMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctor: { degreeBefore?: string; degreeAfter?: string } & { [key: string]: unknown } & { focus: string };
          login: { username: string } & { password: string };
          user: { name?: string; surname?: string } & { [key: string]: unknown };
          address: { state?: string; city?: string; street?: string; zip?: string; isMain?: boolean; info?: string } & {
            [key: string]: unknown;
          };
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctor: { degreeBefore?: string; degreeAfter?: string } & { [key: string]: unknown } & { focus: string };
        login: { username: string } & { password: string };
        user: { name?: string; surname?: string } & { [key: string]: unknown };
        address: { state?: string; city?: string; street?: string; zip?: string; isMain?: boolean; info?: string } & {
          [key: string]: unknown;
        };
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => AuthService.postDoctorRegister({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates contacts for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Contacts successfuly created, returns created contacts
 * @throws ApiError
 */
export const usePatientServicePostContacts = <
  TData = Common.PatientServicePostContactsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
        contact?: string;
        description?: string;
      } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.postContacts({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates addresses for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Addresses successfuly created, returns created addresses
 * @throws ApiError
 */
export const usePatientServicePostAddresses = <
  TData = Common.PatientServicePostAddressesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({
          state?: string;
          city?: string;
          street?: string;
          zip?: string;
          isMain?: boolean;
          info?: string;
        } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.postAddresses({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Register new patient
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly registered and session Id was created
 * @throws ApiError
 */
export const usePatientServicePostPatientRegister = <
  TData = Common.PatientServicePostPatientRegisterMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          login: { username: string } & { password: string };
          user: { name?: string; surname?: string } & { [key: string]: unknown };
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        login: { username: string } & { password: string };
        user: { name?: string; surname?: string } & { [key: string]: unknown };
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.postPatientRegister({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes logged in patient
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Patient successfuly deleted
 * @throws ApiError
 */
export const usePatientServicePostPatientDelete = <
  TData = Common.PatientServicePostPatientDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { password: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { password: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.postPatientDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates appointment with doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Appointment successfuly created
 * @throws ApiError
 */
export const usePatientServicePostPatientAppointments = <
  TData = Common.PatientServicePostPatientAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { doctorId: number; serviceId: number } & { startTime?: string; met?: boolean; notes?: string } & {
          [key: string]: unknown;
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { doctorId: number; serviceId: number } & { startTime?: string; met?: boolean; notes?: string } & {
        [key: string]: unknown;
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      PatientService.postPatientAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Adds doctor to liked
 * @param data The data for the request.
 * @param data.doctorId
 * @returns unknown Doctor successfuly added to liked
 * @throws ApiError
 */
export const usePatientServicePostPatientLikesByDoctorId = <
  TData = Common.PatientServicePostPatientLikesByDoctorIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        doctorId: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      doctorId: number;
    },
    TContext
  >({
    mutationFn: ({ doctorId }) => PatientService.postPatientLikesByDoctorId({ doctorId }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates appointment with doctor as a guest
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Appointment successfuly created
 * @throws ApiError
 */
export const usePatientServicePostGuestAppointments = <
  TData = Common.PatientServicePostGuestAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctorId: number;
          serviceId: number;
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
          patient: { name?: string; surname?: string } & { [key: string]: unknown };
        } & { startTime?: string; met?: boolean; notes?: string } & { [key: string]: unknown };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctorId: number;
        serviceId: number;
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
        patient: { name?: string; surname?: string } & { [key: string]: unknown };
      } & { startTime?: string; met?: boolean; notes?: string } & { [key: string]: unknown };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.postGuestAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates contacts for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Contacts successfuly created, returns created contacts
 * @throws ApiError
 */
export const useDoctorServicePostContacts = <
  TData = Common.DoctorServicePostContactsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
        contact?: string;
        description?: string;
      } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postContacts({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates addresses for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Addresses successfuly created, returns created addresses
 * @throws ApiError
 */
export const useDoctorServicePostAddresses = <
  TData = Common.DoctorServicePostAddressesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({
          state?: string;
          city?: string;
          street?: string;
          zip?: string;
          isMain?: boolean;
          info?: string;
        } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postAddresses({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Register new Doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly registered and session Id was created
 * @throws ApiError
 */
export const useDoctorServicePostDoctorRegister = <
  TData = Common.DoctorServicePostDoctorRegisterMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctor: { degreeBefore?: string; degreeAfter?: string } & { [key: string]: unknown } & { focus: string };
          login: { username: string } & { password: string };
          user: { name?: string; surname?: string } & { [key: string]: unknown };
          address: { state?: string; city?: string; street?: string; zip?: string; isMain?: boolean; info?: string } & {
            [key: string]: unknown;
          };
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctor: { degreeBefore?: string; degreeAfter?: string } & { [key: string]: unknown } & { focus: string };
        login: { username: string } & { password: string };
        user: { name?: string; surname?: string } & { [key: string]: unknown };
        address: { state?: string; city?: string; street?: string; zip?: string; isMain?: boolean; info?: string } & {
          [key: string]: unknown;
        };
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postDoctorRegister({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly deleted
 * @throws ApiError
 */
export const useDoctorServicePostDoctorDelete = <
  TData = Common.DoctorServicePostDoctorDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { password: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { password: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postDoctorDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates opening hours for doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly created opening hours
 * @throws ApiError
 */
export const useDoctorServicePostDoctorHours = <
  TData = Common.DoctorServicePostDoctorHoursMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela" } & {
          [key: string]: unknown;
        } & { from?: string; to?: string } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela" } & {
        [key: string]: unknown;
      } & { from?: string; to?: string } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postDoctorHours({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes opening hours
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly deleted opening hours
 * @throws ApiError
 */
export const useDoctorServicePostDoctorHoursDelete = <
  TData = Common.DoctorServicePostDoctorHoursDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { ids: number[] };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { ids: number[] };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postDoctorHoursDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates opening hours exceptions for doctor
 * **NOTE** If there is a collision on given dates, the exceptions for those days will be overwritten instead
 *
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly created exceptions
 * @throws ApiError
 */
export const useDoctorServicePostDoctorHoursExceptions = <
  TData = Common.DoctorServicePostDoctorHoursExceptionsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ from?: string; to?: string } & { date: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ from?: string; to?: string } & { date: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorService.postDoctorHoursExceptions({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes appointments
 * Either use one or the other, otherwise `ids` will be preffered
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly deleted appointments
 * @throws ApiError
 */
export const useDoctorServicePostDoctorAppointmentsDelete = <
  TData = Common.DoctorServicePostDoctorAppointmentsDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { ids?: number[]; date?: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { ids?: number[]; date?: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorService.postDoctorAppointmentsDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates services for logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Returns created services
 * @throws ApiError
 */
export const useDoctorServicePostDoctorServices = <
  TData = Common.DoctorServicePostDoctorServicesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ serviceName?: string; duration?: number; description?: string } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ serviceName?: string; duration?: number; description?: string } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.postDoctorServices({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates contacts for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Contacts successfuly created, returns created contacts
 * @throws ApiError
 */
export const useDoctorPrivateServicePostContacts = <
  TData = Common.DoctorPrivateServicePostContactsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
        contact?: string;
        description?: string;
      } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.postContacts({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates addresses for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Addresses successfuly created, returns created addresses
 * @throws ApiError
 */
export const useDoctorPrivateServicePostAddresses = <
  TData = Common.DoctorPrivateServicePostAddressesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({
          state?: string;
          city?: string;
          street?: string;
          zip?: string;
          isMain?: boolean;
          info?: string;
        } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.postAddresses({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Register new Doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly registered and session Id was created
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorRegister = <
  TData = Common.DoctorPrivateServicePostDoctorRegisterMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctor: { degreeBefore?: string; degreeAfter?: string } & { [key: string]: unknown } & { focus: string };
          login: { username: string } & { password: string };
          user: { name?: string; surname?: string } & { [key: string]: unknown };
          address: { state?: string; city?: string; street?: string; zip?: string; isMain?: boolean; info?: string } & {
            [key: string]: unknown;
          };
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctor: { degreeBefore?: string; degreeAfter?: string } & { [key: string]: unknown } & { focus: string };
        login: { username: string } & { password: string };
        user: { name?: string; surname?: string } & { [key: string]: unknown };
        address: { state?: string; city?: string; street?: string; zip?: string; isMain?: boolean; info?: string } & {
          [key: string]: unknown;
        };
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.postDoctorRegister({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Doctor successfuly deleted
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorDelete = <
  TData = Common.DoctorPrivateServicePostDoctorDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { password: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { password: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.postDoctorDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates opening hours for doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly created opening hours
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorHours = <
  TData = Common.DoctorPrivateServicePostDoctorHoursMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela" } & {
          [key: string]: unknown;
        } & { from?: string; to?: string } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela" } & {
        [key: string]: unknown;
      } & { from?: string; to?: string } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.postDoctorHours({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes opening hours
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly deleted opening hours
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorHoursDelete = <
  TData = Common.DoctorPrivateServicePostDoctorHoursDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { ids: number[] };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { ids: number[] };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.postDoctorHoursDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates opening hours exceptions for doctor
 * **NOTE** If there is a collision on given dates, the exceptions for those days will be overwritten instead
 *
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly created exceptions
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorHoursExceptions = <
  TData = Common.DoctorPrivateServicePostDoctorHoursExceptionsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ from?: string; to?: string } & { date: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ from?: string; to?: string } & { date: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.postDoctorHoursExceptions({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes appointments
 * Either use one or the other, otherwise `ids` will be preffered
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly deleted appointments
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorAppointmentsDelete = <
  TData = Common.DoctorPrivateServicePostDoctorAppointmentsDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { ids?: number[]; date?: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { ids?: number[]; date?: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.postDoctorAppointmentsDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates services for logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Returns created services
 * @throws ApiError
 */
export const useDoctorPrivateServicePostDoctorServices = <
  TData = Common.DoctorPrivateServicePostDoctorServicesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ serviceName?: string; duration?: number; description?: string } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ serviceName?: string; duration?: number; description?: string } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.postDoctorServices({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates appointment with doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Appointment successfuly created
 * @throws ApiError
 */
export const useAppointmentServicePostPatientAppointments = <
  TData = Common.AppointmentServicePostPatientAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { doctorId: number; serviceId: number } & { startTime?: string; met?: boolean; notes?: string } & {
          [key: string]: unknown;
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { doctorId: number; serviceId: number } & { startTime?: string; met?: boolean; notes?: string } & {
        [key: string]: unknown;
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      AppointmentService.postPatientAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Creates appointment with doctor as a guest
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Appointment successfuly created
 * @throws ApiError
 */
export const useAppointmentServicePostGuestAppointments = <
  TData = Common.AppointmentServicePostGuestAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctorId: number;
          serviceId: number;
          contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
            contact?: string;
            description?: string;
          } & { [key: string]: unknown })[];
          patient: { name?: string; surname?: string } & { [key: string]: unknown };
        } & { startTime?: string; met?: boolean; notes?: string } & { [key: string]: unknown };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctorId: number;
        serviceId: number;
        contacts: ({ kind?: "PHONE" | "EMAIL" } & { [key: string]: unknown } & { kind?: "PHONE" | "EMAIL" } & {
          contact?: string;
          description?: string;
        } & { [key: string]: unknown })[];
        patient: { name?: string; surname?: string } & { [key: string]: unknown };
      } & { startTime?: string; met?: boolean; notes?: string } & { [key: string]: unknown };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      AppointmentService.postGuestAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes appointments
 * Either use one or the other, otherwise `ids` will be preffered
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly deleted appointments
 * @throws ApiError
 */
export const useAppointmentServicePostDoctorAppointmentsDelete = <
  TData = Common.AppointmentServicePostDoctorAppointmentsDeleteMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { ids?: number[]; date?: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { ids?: number[]; date?: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      AppointmentService.postDoctorAppointmentsDelete({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Upload profile picture for user
 * @param data The data for the request.
 * @param data.requestBody
 * @param data.userId
 * @returns unknown Profile picture successfuly uploaded
 * @throws ApiError
 */
export const useCdnServicePostUserByUserIdProfilePicture = <
  TData = Common.CdnServicePostUserByUserIdProfilePictureMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        file: unknown;
        userId: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      file: unknown;
      userId: number;
    },
    TContext
  >({
    mutationFn: ({ file, userId }) =>
      CdnService.postUserByUserIdProfilePicture({ file, userId }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Update login credentials for user of type `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated login credentials
 * @throws ApiError
 */
export const useAuthServicePutLogin = <
  TData = Common.AuthServicePutLoginMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { password: string } & { newPassword?: string; newUsername?: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { password: string } & { newPassword?: string; newUsername?: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => AuthService.putLogin({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Update login credentials for user of type `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated login credentials
 * @throws ApiError
 */
export const usePatientServicePutLogin = <
  TData = Common.PatientServicePutLoginMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { password: string } & { newPassword?: string; newUsername?: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { password: string } & { newPassword?: string; newUsername?: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.putLogin({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates contacts for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Contacts successfuly updated, returns updated contacts
 * @throws ApiError
 */
export const usePatientServicePutContacts = <
  TData = Common.PatientServicePutContactsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { kind?: "PHONE" | "EMAIL" } & { contact?: string; description?: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { kind?: "PHONE" | "EMAIL" } & { contact?: string; description?: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.putContacts({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates addresses for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Addresses successfuly updated, returns updated addresses
 * @throws ApiError
 */
export const usePatientServicePutAddresses = <
  TData = Common.PatientServicePutAddressesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & {
          state?: string;
          city?: string;
          street?: string;
          zip?: string;
          isMain?: boolean;
          info?: string;
        })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & {
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.putAddresses({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Update personal details of currently logged in patient
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Data were successfuly updated, returns updated data
 * @throws ApiError
 */
export const usePatientServicePutPatient = <
  TData = Common.PatientServicePutPatientMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { login: { password: string }; user?: { name?: string; surname?: string } };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { login: { password: string }; user?: { name?: string; surname?: string } };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => PatientService.putPatient({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Update login credentials for user of type `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated login credentials
 * @throws ApiError
 */
export const useDoctorServicePutLogin = <
  TData = Common.DoctorServicePutLoginMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: { password: string } & { newPassword?: string; newUsername?: string };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: { password: string } & { newPassword?: string; newUsername?: string };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putLogin({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates contacts for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Contacts successfuly updated, returns updated contacts
 * @throws ApiError
 */
export const useDoctorServicePutContacts = <
  TData = Common.DoctorServicePutContactsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { kind?: "PHONE" | "EMAIL" } & { contact?: string; description?: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { kind?: "PHONE" | "EMAIL" } & { contact?: string; description?: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putContacts({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates addresses for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Addresses successfuly updated, returns updated addresses
 * @throws ApiError
 */
export const useDoctorServicePutAddresses = <
  TData = Common.DoctorServicePutAddressesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & {
          state?: string;
          city?: string;
          street?: string;
          zip?: string;
          isMain?: boolean;
          info?: string;
        })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & {
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putAddresses({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates personal details of logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated personal details, returns updated personal details
 * @throws ApiError
 */
export const useDoctorServicePutDoctor = <
  TData = Common.DoctorServicePutDoctorMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctor?: { degreeBefore?: string; degreeAfter?: string } & { focus?: string };
          user?: { name?: string; surname?: string };
          login: { password: string };
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctor?: { degreeBefore?: string; degreeAfter?: string } & { focus?: string };
        user?: { name?: string; surname?: string };
        login: { password: string };
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putDoctor({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates opening hours
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated opening hours
 * @throws ApiError
 */
export const useDoctorServicePutDoctorHours = <
  TData = Common.DoctorServicePutDoctorHoursMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & {
          day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela";
        } & { [key: string]: unknown } & { from?: string; to?: string } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & {
        day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela";
      } & { [key: string]: unknown } & { from?: string; to?: string } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putDoctorHours({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates opening hours exceptions
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated opening hours
 * @throws ApiError
 */
export const useDoctorServicePutDoctorHoursExceptions = <
  TData = Common.DoctorServicePutDoctorHoursExceptionsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { from?: string; to?: string } & { date: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { from?: string; to?: string } & { date: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorService.putDoctorHoursExceptions({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates appointments
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated appointments
 * @throws ApiError
 */
export const useDoctorServicePutDoctorAppointments = <
  TData = Common.DoctorServicePutDoctorAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { startTime?: string; endTime?: string; met?: boolean; notes?: string } & {
          serviceId?: number;
        })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { startTime?: string; endTime?: string; met?: boolean; notes?: string } & {
        serviceId?: number;
      })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putDoctorAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates services for logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Returns updated services
 * @throws ApiError
 */
export const useDoctorServicePutDoctorServices = <
  TData = Common.DoctorServicePutDoctorServicesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { serviceName?: string; duration?: number; description?: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { serviceName?: string; duration?: number; description?: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorService.putDoctorServices({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates contacts for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Contacts successfuly updated, returns updated contacts
 * @throws ApiError
 */
export const useDoctorPrivateServicePutContacts = <
  TData = Common.DoctorPrivateServicePutContactsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { kind?: "PHONE" | "EMAIL" } & { contact?: string; description?: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { kind?: "PHONE" | "EMAIL" } & { contact?: string; description?: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.putContacts({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates addresses for logged in `user`
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Addresses successfuly updated, returns updated addresses
 * @throws ApiError
 */
export const useDoctorPrivateServicePutAddresses = <
  TData = Common.DoctorPrivateServicePutAddressesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & {
          state?: string;
          city?: string;
          street?: string;
          zip?: string;
          isMain?: boolean;
          info?: string;
        })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & {
        state?: string;
        city?: string;
        street?: string;
        zip?: string;
        isMain?: boolean;
        info?: string;
      })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.putAddresses({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates personal details of logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated personal details, returns updated personal details
 * @throws ApiError
 */
export const useDoctorPrivateServicePutDoctor = <
  TData = Common.DoctorPrivateServicePutDoctorMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: {
          doctor?: { degreeBefore?: string; degreeAfter?: string } & { focus?: string };
          user?: { name?: string; surname?: string };
          login: { password: string };
        };
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: {
        doctor?: { degreeBefore?: string; degreeAfter?: string } & { focus?: string };
        user?: { name?: string; surname?: string };
        login: { password: string };
      };
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.putDoctor({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates opening hours
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated opening hours
 * @throws ApiError
 */
export const useDoctorPrivateServicePutDoctorHours = <
  TData = Common.DoctorPrivateServicePutDoctorHoursMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & {
          day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela";
        } & { [key: string]: unknown } & { from?: string; to?: string } & { [key: string]: unknown })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & {
        day?: "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela";
      } & { [key: string]: unknown } & { from?: string; to?: string } & { [key: string]: unknown })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) => DoctorPrivateService.putDoctorHours({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates opening hours exceptions
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated opening hours
 * @throws ApiError
 */
export const useDoctorPrivateServicePutDoctorHoursExceptions = <
  TData = Common.DoctorPrivateServicePutDoctorHoursExceptionsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { from?: string; to?: string } & { date: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { from?: string; to?: string } & { date: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.putDoctorHoursExceptions({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates appointments
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated appointments
 * @throws ApiError
 */
export const useDoctorPrivateServicePutDoctorAppointments = <
  TData = Common.DoctorPrivateServicePutDoctorAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { startTime?: string; endTime?: string; met?: boolean; notes?: string } & {
          serviceId?: number;
        })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { startTime?: string; endTime?: string; met?: boolean; notes?: string } & {
        serviceId?: number;
      })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.putDoctorAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates services for logged in doctor
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Returns updated services
 * @throws ApiError
 */
export const useDoctorPrivateServicePutDoctorServices = <
  TData = Common.DoctorPrivateServicePutDoctorServicesMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { serviceName?: string; duration?: number; description?: string })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { serviceName?: string; duration?: number; description?: string })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      DoctorPrivateService.putDoctorServices({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Updates appointments
 * @param data The data for the request.
 * @param data.requestBody
 * @returns unknown Successfuly updated appointments
 * @throws ApiError
 */
export const useAppointmentServicePutDoctorAppointments = <
  TData = Common.AppointmentServicePutDoctorAppointmentsMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        requestBody: ({ id: number } & { startTime?: string; endTime?: string; met?: boolean; notes?: string } & {
          serviceId?: number;
        })[];
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      requestBody: ({ id: number } & { startTime?: string; endTime?: string; met?: boolean; notes?: string } & {
        serviceId?: number;
      })[];
    },
    TContext
  >({
    mutationFn: ({ requestBody }) =>
      AppointmentService.putDoctorAppointments({ requestBody }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes contact with `id` for logged in `user`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Contact successfuly deleted
 * @throws ApiError
 */
export const usePatientServiceDeleteContactsById = <
  TData = Common.PatientServiceDeleteContactsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({ mutationFn: ({ id }) => PatientService.deleteContactsById({ id }) as unknown as Promise<TData>, ...options });
/**
 * Deletes address with `id` for logged in `user`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Address successfuly deleted
 * @throws ApiError
 */
export const usePatientServiceDeleteAddressesById = <
  TData = Common.PatientServiceDeleteAddressesByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({ mutationFn: ({ id }) => PatientService.deleteAddressesById({ id }) as unknown as Promise<TData>, ...options });
/**
 * Deletes appointment by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Appointment successfuly deleted
 * @throws ApiError
 */
export const usePatientServiceDeletePatientAppointmentsById = <
  TData = Common.PatientServiceDeletePatientAppointmentsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => PatientService.deletePatientAppointmentsById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Removes doctor with id from liked doctors of logged in patient
 * @param data The data for the request.
 * @param data.doctorId
 * @returns unknown Successfuly deleted
 * @throws ApiError
 */
export const usePatientServiceDeletePatientLikesByDoctorId = <
  TData = Common.PatientServiceDeletePatientLikesByDoctorIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        doctorId: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      doctorId: number;
    },
    TContext
  >({
    mutationFn: ({ doctorId }) =>
      PatientService.deletePatientLikesByDoctorId({ doctorId }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes contact with `id` for logged in `user`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Contact successfuly deleted
 * @throws ApiError
 */
export const useDoctorServiceDeleteContactsById = <
  TData = Common.DoctorServiceDeleteContactsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({ mutationFn: ({ id }) => DoctorService.deleteContactsById({ id }) as unknown as Promise<TData>, ...options });
/**
 * Deletes address with `id` for logged in `user`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Address successfuly deleted
 * @throws ApiError
 */
export const useDoctorServiceDeleteAddressesById = <
  TData = Common.DoctorServiceDeleteAddressesByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({ mutationFn: ({ id }) => DoctorService.deleteAddressesById({ id }) as unknown as Promise<TData>, ...options });
/**
 * Deletes opening hours exception
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Successfuly deleted exception
 * @throws ApiError
 */
export const useDoctorServiceDeleteDoctorHoursExceptionsById = <
  TData = Common.DoctorServiceDeleteDoctorHoursExceptionsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<UseMutationOptions<TData, TError, { id: number }, TContext>, "mutationFn">,
) =>
  useMutation<TData, TError, { id: number }, TContext>({
    mutationFn: ({ id }) => DoctorService.deleteDoctorHoursExceptionsById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes service with `id`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Successfuly deleted service
 * @throws ApiError
 */
export const useDoctorServiceDeleteDoctorServicesById = <
  TData = Common.DoctorServiceDeleteDoctorServicesByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => DoctorService.deleteDoctorServicesById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes contact with `id` for logged in `user`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Contact successfuly deleted
 * @throws ApiError
 */
export const useDoctorPrivateServiceDeleteContactsById = <
  TData = Common.DoctorPrivateServiceDeleteContactsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => DoctorPrivateService.deleteContactsById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes address with `id` for logged in `user`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Address successfuly deleted
 * @throws ApiError
 */
export const useDoctorPrivateServiceDeleteAddressesById = <
  TData = Common.DoctorPrivateServiceDeleteAddressesByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => DoctorPrivateService.deleteAddressesById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes opening hours exception
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Successfuly deleted exception
 * @throws ApiError
 */
export const useDoctorPrivateServiceDeleteDoctorHoursExceptionsById = <
  TData = Common.DoctorPrivateServiceDeleteDoctorHoursExceptionsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => DoctorPrivateService.deleteDoctorHoursExceptionsById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes service with `id`
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Successfuly deleted service
 * @throws ApiError
 */
export const useDoctorPrivateServiceDeleteDoctorServicesById = <
  TData = Common.DoctorPrivateServiceDeleteDoctorServicesByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => DoctorPrivateService.deleteDoctorServicesById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Deletes appointment by id
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Appointment successfuly deleted
 * @throws ApiError
 */
export const useAppointmentServiceDeletePatientAppointmentsById = <
  TData = Common.AppointmentServiceDeletePatientAppointmentsByIdMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        id: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      id: number;
    },
    TContext
  >({
    mutationFn: ({ id }) => AppointmentService.deletePatientAppointmentsById({ id }) as unknown as Promise<TData>,
    ...options,
  });
/**
 * Delete profile picture for user
 * @param data The data for the request.
 * @param data.userId
 * @returns unknown Profile picture successfuly deleted
 * @throws ApiError
 */
export const useCdnServiceDeleteUserByUserIdProfilePicture = <
  TData = Common.CdnServiceDeleteUserByUserIdProfilePictureMutationResult,
  TError = unknown,
  TContext = unknown,
>(
  options?: Omit<
    UseMutationOptions<
      TData,
      TError,
      {
        userId: number;
      },
      TContext
    >,
    "mutationFn"
  >,
) =>
  useMutation<
    TData,
    TError,
    {
      userId: number;
    },
    TContext
  >({
    mutationFn: ({ userId }) => CdnService.deleteUserByUserIdProfilePicture({ userId }) as unknown as Promise<TData>,
    ...options,
  });
