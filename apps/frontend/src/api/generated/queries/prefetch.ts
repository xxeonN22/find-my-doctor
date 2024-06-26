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
export const prefetchUseAuthServiceGetLogin = (queryClient: QueryClient) =>
  queryClient.prefetchQuery({ queryKey: Common.UseAuthServiceGetLoginKeyFn(), queryFn: () => AuthService.getLogin() });
/**
 * Fetches contacts of logged in `user`
 * @param data The data for the request.
 * @param data.order Sort order
 * @param data.page Which page should be fetched, first page is used if out of range or not supplied
 * @param data.limit Limit of max amount of elements on page, can be anywhere between 1 and 25. Default value is `10`
 * @returns unknown Returns contacts
 * @throws ApiError
 */
export const prefetchUsePatientServiceGetContacts = (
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
    queryKey: Common.UsePatientServiceGetContactsKeyFn({ limit, order, page }),
    queryFn: () => PatientService.getContacts({ limit, order, page }),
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
export const prefetchUsePatientServiceGetAddresses = (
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
    queryKey: Common.UsePatientServiceGetAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => PatientService.getAddresses({ limit, main, order, page }),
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
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns appointment
 * @throws ApiError
 */
export const prefetchUsePatientServiceGetPatientAppointmentsById = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientAppointmentsByIdKeyFn({ id }),
    queryFn: () => PatientService.getPatientAppointmentsById({ id }),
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
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns rating
 * @throws ApiError
 */
export const prefetchUsePatientServiceGetPatientRatingsById = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UsePatientServiceGetPatientRatingsByIdKeyFn({ id }),
    queryFn: () => PatientService.getPatientRatingsById({ id }),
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
export const prefetchUseDoctorServiceGetContacts = (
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
    queryKey: Common.UseDoctorServiceGetContactsKeyFn({ limit, order, page }),
    queryFn: () => DoctorService.getContacts({ limit, order, page }),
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
export const prefetchUseDoctorServiceGetAddresses = (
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
    queryKey: Common.UseDoctorServiceGetAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => DoctorService.getAddresses({ limit, main, order, page }),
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
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns public data of the doctor
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorById = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdKeyFn({ id }),
    queryFn: () => DoctorService.getDoctorById({ id }),
  });
/**
 * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns current opening hours with exceptions
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdHours = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursKeyFn({ id }),
    queryFn: () => DoctorService.getDoctorByIdHours({ id }),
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
export const prefetchUseDoctorServiceGetDoctorByIdHoursExceptions = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdHoursExceptionsKeyFn({ id, limit, order, page }),
    queryFn: () => DoctorService.getDoctorByIdHoursExceptions({ id, limit, order, page }),
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @param data.id
 * @returns string Returns requested timeslots
 * @throws ApiError
 */
export const prefetchUseDoctorServiceGetDoctorByIdTimeslots = (
  queryClient: QueryClient,
  {
    date,
    id,
  }: {
    date: string;
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdTimeslotsKeyFn({ date, id }),
    queryFn: () => DoctorService.getDoctorByIdTimeslots({ date, id }),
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
export const prefetchUseDoctorServiceGetDoctorByIdServices = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdServicesKeyFn({ id, limit, order, page, sort }),
    queryFn: () => DoctorService.getDoctorByIdServices({ id, limit, order, page, sort }),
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
export const prefetchUseDoctorServiceGetDoctorByIdAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdAddressesKeyFn({ id, limit, main, order, page }),
    queryFn: () => DoctorService.getDoctorByIdAddresses({ id, limit, main, order, page }),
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
export const prefetchUseDoctorServiceGetDoctorByIdContacts = (
  queryClient: QueryClient,
  {
    id,
    limit,
    page,
  }: {
    id: number;
    limit?: number;
    page?: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdContactsKeyFn({ id, limit, page }),
    queryFn: () => DoctorService.getDoctorByIdContacts({ id, limit, page }),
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
export const prefetchUseDoctorServiceGetDoctorByIdRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorServiceGetDoctorByIdRatingsKeyFn({ id, limit, order, page, sort }),
    queryFn: () => DoctorService.getDoctorByIdRatings({ id, limit, order, page, sort }),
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
export const prefetchUseDoctorPrivateServiceGetContacts = (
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
    queryKey: Common.UseDoctorPrivateServiceGetContactsKeyFn({ limit, order, page }),
    queryFn: () => DoctorPrivateService.getContacts({ limit, order, page }),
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
export const prefetchUseDoctorPrivateServiceGetAddresses = (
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
    queryKey: Common.UseDoctorPrivateServiceGetAddressesKeyFn({ limit, main, order, page }),
    queryFn: () => DoctorPrivateService.getAddresses({ limit, main, order, page }),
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
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns appointment
 * @throws ApiError
 */
export const prefetchUseAppointmentServiceGetPatientAppointmentsById = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseAppointmentServiceGetPatientAppointmentsByIdKeyFn({ id }),
    queryFn: () => AppointmentService.getPatientAppointmentsById({ id }),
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
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns rating
 * @throws ApiError
 */
export const prefetchUseRatingServiceGetPatientRatingsById = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseRatingServiceGetPatientRatingsByIdKeyFn({ id }),
    queryFn: () => RatingService.getPatientRatingsById({ id }),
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
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns public data of the doctor
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorById = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdKeyFn({ id }),
    queryFn: () => DoctorPublicService.getDoctorById({ id }),
  });
/**
 * Fetches current opening hours of doctor with id `id` with exceptions (during this day onward)
 * @param data The data for the request.
 * @param data.id
 * @returns unknown Returns current opening hours with exceptions
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdHours = (
  queryClient: QueryClient,
  {
    id,
  }: {
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdHoursKeyFn({ id }),
    queryFn: () => DoctorPublicService.getDoctorByIdHours({ id }),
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
export const prefetchUseDoctorPublicServiceGetDoctorByIdHoursExceptions = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdHoursExceptionsKeyFn({ id, limit, order, page }),
    queryFn: () => DoctorPublicService.getDoctorByIdHoursExceptions({ id, limit, order, page }),
  });
/**
 * Fetches currently occupied timeslots of doctor with id `id` on given date
 * @param data The data for the request.
 * @param data.date Returns only elements that have startTime on this date
 * @param data.id
 * @returns string Returns requested timeslots
 * @throws ApiError
 */
export const prefetchUseDoctorPublicServiceGetDoctorByIdTimeslots = (
  queryClient: QueryClient,
  {
    date,
    id,
  }: {
    date: string;
    id: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdTimeslotsKeyFn({ date, id }),
    queryFn: () => DoctorPublicService.getDoctorByIdTimeslots({ date, id }),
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
export const prefetchUseDoctorPublicServiceGetDoctorByIdServices = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdServicesKeyFn({ id, limit, order, page, sort }),
    queryFn: () => DoctorPublicService.getDoctorByIdServices({ id, limit, order, page, sort }),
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
export const prefetchUseDoctorPublicServiceGetDoctorByIdAddresses = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdAddressesKeyFn({ id, limit, main, order, page }),
    queryFn: () => DoctorPublicService.getDoctorByIdAddresses({ id, limit, main, order, page }),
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
export const prefetchUseDoctorPublicServiceGetDoctorByIdContacts = (
  queryClient: QueryClient,
  {
    id,
    limit,
    page,
  }: {
    id: number;
    limit?: number;
    page?: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdContactsKeyFn({ id, limit, page }),
    queryFn: () => DoctorPublicService.getDoctorByIdContacts({ id, limit, page }),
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
export const prefetchUseDoctorPublicServiceGetDoctorByIdRatings = (
  queryClient: QueryClient,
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
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseDoctorPublicServiceGetDoctorByIdRatingsKeyFn({ id, limit, order, page, sort }),
    queryFn: () => DoctorPublicService.getDoctorByIdRatings({ id, limit, order, page, sort }),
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
 * @param data The data for the request.
 * @param data.userId
 * @returns string Returns profile picture data
 * @throws ApiError
 */
export const prefetchUseCdnServiceGetUserByUserIdProfilePicture = (
  queryClient: QueryClient,
  {
    userId,
  }: {
    userId: number;
  },
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseCdnServiceGetUserByUserIdProfilePictureKeyFn({ userId }),
    queryFn: () => CdnService.getUserByUserIdProfilePicture({ userId }),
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
