// generated with @7nohe/openapi-react-query-codegen@1.4.1

import { type QueryClient } from "@tanstack/react-query";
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
export const prefetchUseAuthServiceGetByUserLogin = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseAuthServiceGetByUserLoginKeyFn(),
    queryFn: () => AuthService.getByUserLogin(),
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
export const prefetchUsePatientServiceGetByUserContacts = (
  queryClient: QueryClient,
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetByUserContactsKeyFn({ limit, order, page }),
    queryFn: () => PatientService.getByUserContacts({ limit, order, page }),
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
export const prefetchUsePatientServiceGetByUserAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetByUserAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => PatientService.getByUserAddresses({ limit, main, order, page }),
  });
/**
 * Get personal details of currently logged in patient
 * @returns unknown Returns personal details of the patient
 * @throws ApiError
 */
export const prefetchUsePatientServiceGetPatient = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientKeyFn(),
    queryFn: () => PatientService.getPatient(),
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
export const prefetchUsePatientServiceGetPatientAppointments = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientAppointmentsKeyFn({
      date,
      divide,
      limit,
      name,
      order,
      page,
      sort,
      surname,
    }),
    queryFn: () => PatientService.getPatientAppointments({ date, divide, limit, name, order, page, sort, surname }),
  });
/**
 * Fetches appointment by id
 * @returns unknown Returns appointment
 * @throws ApiError
 */
export const prefetchUsePatientServiceGetPatientAppointmentsById = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientAppointmentsByIdKeyFn(),
    queryFn: () => PatientService.getPatientAppointmentsById(),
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
export const prefetchUsePatientServiceGetPatientRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientRatingsKeyFn({ limit, name, order, page, sort, surname }),
    queryFn: () => PatientService.getPatientRatings({ limit, name, order, page, sort, surname }),
  });
/**
 * Fetches rating by id
 * @returns unknown Returns rating
 * @throws ApiError
 */
export const prefetchUsePatientServiceGetPatientRatingsById = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientRatingsByIdKeyFn(),
    queryFn: () => PatientService.getPatientRatingsById(),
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
export const prefetchUsePatientServiceGetPatientLikes = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientLikesKeyFn({ focus, limit, name, order, page, sort, surname }),
    queryFn: () => PatientService.getPatientLikes({ focus, limit, name, order, page, sort, surname }),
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
export const prefetchUseDoctorServiceGetByUserContacts = (
  queryClient: QueryClient,
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetByUserContactsKeyFn({ limit, order, page }),
    queryFn: () => DoctorService.getByUserContacts({ limit, order, page }),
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
export const prefetchUseDoctorServiceGetByUserAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetByUserAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => DoctorService.getByUserAddresses({ limit, main, order, page }),
  });
/**
 * Fetches personal details of logged in doctor
 * @returns unknown Returns personal details
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctor = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorKeyFn(),
    queryFn: () => DoctorService.getDoctor(),
  });
/**
 * Fetches opening hours of logged in doctor
 * @returns unknown Returns opening hours
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorHours = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorHoursKeyFn(),
    queryFn: () => DoctorService.getDoctorHours(),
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
export const prefetchUseDoctorServiceGetDoctorHoursExceptions = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorHoursExceptionsKeyFn({ history, limit, order, page }),
    queryFn: () => DoctorService.getDoctorHoursExceptions({ history, limit, order, page }),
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
export const prefetchUseDoctorServiceGetDoctorAppointments = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorAppointmentsKeyFn({ date, divide, limit, order, page, service, sort }),
    queryFn: () => DoctorService.getDoctorAppointments({ date, divide, limit, order, page, service, sort }),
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
export const prefetchUseDoctorServiceGetDoctorServices = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorServicesKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorService.getDoctorServices({ limit, order, page, sort }),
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
export const prefetchUseDoctorServiceGetDoctorRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorRatingsKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorService.getDoctorRatings({ limit, order, page, sort }),
  });
/**
 * Get public data of doctor by id
 * @returns unknown Returns public data of the doctor
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorById = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdKeyFn(),
    queryFn: () => DoctorService.getDoctorById(),
  });
/**
 * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
 * @returns unknown Returns current opening hours with exceptions
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdHours = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursKeyFn(),
    queryFn: () => DoctorService.getDoctorByIdHours(),
  });
/**
 * Fetches current opening hours exceptions of doctor with id `id`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns current opening hours exceptions, from today onward
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdHoursExceptions = (
  queryClient: QueryClient,
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursExceptionsKeyFn({ limit, order, page }),
    queryFn: () => DoctorService.getDoctorByIdHoursExceptions({ limit, order, page }),
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @returns string Returns requested timeslots
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdTimeslots = (
  queryClient: QueryClient,
  {
    date,
  }: {
    date: string;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdTimeslotsKeyFn({ date }),
    queryFn: () => DoctorService.getDoctorByIdTimeslots({ date }),
  });
/**
 * Fetches available services of doctor with id `id`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by selected field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested services
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdServices = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdServicesKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorService.getDoctorByIdServices({ limit, order, page, sort }),
  });
/**
 * Fetches addresses of doctor with id `id`
 * @param data The data for the request.
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested addresses
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => DoctorService.getDoctorByIdAddresses({ limit, main, order, page }),
  });
/**
 * Fetches contacts of doctor with id `id`
 * @param data The data for the request.
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested contacts
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdContacts = (
  queryClient: QueryClient,
  {
    limit,
    page,
  }: {
    limit?: number;
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdContactsKeyFn({ limit, page }),
    queryFn: () => DoctorService.getDoctorByIdContacts({ limit, page }),
  });
/**
 * Fetches available ratings of doctor with id `id`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested ratings
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdRatingsKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorService.getDoctorByIdRatings({ limit, order, page, sort }),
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
export const prefetchUseDoctorServiceGetDoctorSearch = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorSearchKeyFn({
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
    }),
    queryFn: () =>
      DoctorService.getDoctorSearch({ city, focus, limit, name, order, page, sort, state, street, surname, zip }),
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDataFocus = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDataFocusKeyFn(),
    queryFn: () => DoctorService.getDataFocus(),
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDataCity = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDataCityKeyFn(),
    queryFn: () => DoctorService.getDataCity(),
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
export const prefetchUseDoctorPrivateServiceGetByUserContacts = (
  queryClient: QueryClient,
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetByUserContactsKeyFn({ limit, order, page }),
    queryFn: () => DoctorPrivateService.getByUserContacts({ limit, order, page }),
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
export const prefetchUseDoctorPrivateServiceGetByUserAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetByUserAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => DoctorPrivateService.getByUserAddresses({ limit, main, order, page }),
  });
/**
 * Fetches personal details of logged in doctor
 * @returns unknown Returns personal details
 * @throws ApiError
 */
export const prefetchUseDoctorPrivateServiceGetDoctor = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorKeyFn(),
    queryFn: () => DoctorPrivateService.getDoctor(),
  });
/**
 * Fetches opening hours of logged in doctor
 * @returns unknown Returns opening hours
 * @throws ApiError
 */
export const prefetchUseDoctorPrivateServiceGetDoctorHours = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorHoursKeyFn(),
    queryFn: () => DoctorPrivateService.getDoctorHours(),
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
export const prefetchUseDoctorPrivateServiceGetDoctorHoursExceptions = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorHoursExceptionsKeyFn({ history, limit, order, page }),
    queryFn: () => DoctorPrivateService.getDoctorHoursExceptions({ history, limit, order, page }),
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
export const prefetchUseDoctorPrivateServiceGetDoctorAppointments = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorAppointmentsKeyFn({
      date,
      divide,
      limit,
      order,
      page,
      service,
      sort,
    }),
    queryFn: () => DoctorPrivateService.getDoctorAppointments({ date, divide, limit, order, page, service, sort }),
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
export const prefetchUseDoctorPrivateServiceGetDoctorServices = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorServicesKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorPrivateService.getDoctorServices({ limit, order, page, sort }),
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
export const prefetchUseDoctorPrivateServiceGetDoctorRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPrivateServiceGetDoctorRatingsKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorPrivateService.getDoctorRatings({ limit, order, page, sort }),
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
export const prefetchUseAppointmentServiceGetPatientAppointments = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseAppointmentServiceGetPatientAppointmentsKeyFn({
      date,
      divide,
      limit,
      name,
      order,
      page,
      sort,
      surname,
    }),
    queryFn: () => AppointmentService.getPatientAppointments({ date, divide, limit, name, order, page, sort, surname }),
  });
/**
 * Fetches appointment by id
 * @returns unknown Returns appointment
 * @throws ApiError
 */
export const prefetchUseAppointmentServiceGetPatientAppointmentsById = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseAppointmentServiceGetPatientAppointmentsByIdKeyFn(),
    queryFn: () => AppointmentService.getPatientAppointmentsById(),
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
export const prefetchUseAppointmentServiceGetDoctorAppointments = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseAppointmentServiceGetDoctorAppointmentsKeyFn({
      date,
      divide,
      limit,
      order,
      page,
      service,
      sort,
    }),
    queryFn: () => AppointmentService.getDoctorAppointments({ date, divide, limit, order, page, service, sort }),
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
export const prefetchUseRatingServiceGetPatientRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseRatingServiceGetPatientRatingsKeyFn({ limit, name, order, page, sort, surname }),
    queryFn: () => RatingService.getPatientRatings({ limit, name, order, page, sort, surname }),
  });
/**
 * Fetches rating by id
 * @returns unknown Returns rating
 * @throws ApiError
 */
export const prefetchUseRatingServiceGetPatientRatingsById = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseRatingServiceGetPatientRatingsByIdKeyFn(),
    queryFn: () => RatingService.getPatientRatingsById(),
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
export const prefetchUseRatingServiceGetDoctorRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseRatingServiceGetDoctorRatingsKeyFn({ limit, order, page, sort }),
    queryFn: () => RatingService.getDoctorRatings({ limit, order, page, sort }),
  });
/**
 * Get public data of doctor by id
 * @returns unknown Returns public data of the doctor
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorById = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdKeyFn(),
    queryFn: () => DoctorPublicService.getDoctorById(),
  });
/**
 * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
 * @returns unknown Returns current opening hours with exceptions
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdHours = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdHoursKeyFn(),
    queryFn: () => DoctorPublicService.getDoctorByIdHours(),
  });
/**
 * Fetches current opening hours exceptions of doctor with id `id`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns current opening hours exceptions, from today onward
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdHoursExceptions = (
  queryClient: QueryClient,
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdHoursExceptionsKeyFn({ limit, order, page }),
    queryFn: () => DoctorPublicService.getDoctorByIdHoursExceptions({ limit, order, page }),
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @returns string Returns requested timeslots
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdTimeslots = (
  queryClient: QueryClient,
  {
    date,
  }: {
    date: string;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdTimeslotsKeyFn({ date }),
    queryFn: () => DoctorPublicService.getDoctorByIdTimeslots({ date }),
  });
/**
 * Fetches available services of doctor with id `id`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by selected field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested services
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdServices = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdServicesKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorPublicService.getDoctorByIdServices({ limit, order, page, sort }),
  });
/**
 * Fetches addresses of doctor with id `id`
 * @param data The data for the request.
 * @param data.main Only fetch main address or fetch every address except the main
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested addresses
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => DoctorPublicService.getDoctorByIdAddresses({ limit, main, order, page }),
  });
/**
 * Fetches contacts of doctor with id `id`
 * @param data The data for the request.
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested contacts
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdContacts = (
  queryClient: QueryClient,
  {
    limit,
    page,
  }: {
    limit?: number;
    page?: number;
  } = {},
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdContactsKeyFn({ limit, page }),
    queryFn: () => DoctorPublicService.getDoctorByIdContacts({ limit, page }),
  });
/**
 * Fetches available ratings of doctor with id `id`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.sort Sort by this field, default is createdAt descending
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns requested ratings
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdRatingsKeyFn({ limit, order, page, sort }),
    queryFn: () => DoctorPublicService.getDoctorByIdRatings({ limit, order, page, sort }),
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDataFocus = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDataFocusKeyFn(),
    queryFn: () => DoctorPublicService.getDataFocus(),
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDataCity = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDataCityKeyFn(),
    queryFn: () => DoctorPublicService.getDataCity(),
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
export const prefetchUseSearchServiceGetDoctorSearch = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseSearchServiceGetDoctorSearchKeyFn({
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
    }),
    queryFn: () =>
      SearchService.getDoctorSearch({ city, focus, limit, name, order, page, sort, state, street, surname, zip }),
  });
/**
 * Fetch profile picture of user
 * @returns string Returns profile picture data
 * @throws ApiError
 */
export const prefetchUseCdnServiceGetUserByUserIdProfilePicture = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseCdnServiceGetUserByUserIdProfilePictureKeyFn(),
    queryFn: () => CdnService.getUserByUserIdProfilePicture(),
  });
/**
 * Fetches available valid values of an enum `name` and it's translation in `locale`
 * **NOTE**: For `locale` use IETF BCP 47 language tags (e.g. for Slovak locale use sk_SK)
 *
 * @returns unknown Returns enum values with translation
 * @throws ApiError
 */
export const prefetchUseDataServiceGetDataEnumByNameByLocale = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDataServiceGetDataEnumByNameByLocaleKeyFn(),
    queryFn: () => DataService.getDataEnumByNameByLocale(),
  });
/**
 * Fetches all of the "specializations" of all available doctors
 * @returns string Returns "specializations"
 * @throws ApiError
 */
export const prefetchUseDataServiceGetDataFocus = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDataServiceGetDataFocusKeyFn(),
    queryFn: () => DataService.getDataFocus(),
  });
/**
 * Fetches all of the cities from all of the addresses of available doctors
 * @returns string Returns cities
 * @throws ApiError
 */
export const prefetchUseDataServiceGetDataCity = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDataServiceGetDataCityKeyFn(),
    queryFn: () => DataService.getDataCity(),
  });
