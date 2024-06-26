// generated with @7nohe/openapi-react-query-codegen@1.4.1

import { UseQueryResult } from "@tanstack/react-query";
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
export type AuthServiceGetByUserLoginDefaultResponse = Awaited<ReturnType<typeof AuthService.getByUserLogin>>;
export type AuthServiceGetByUserLoginQueryResult<
  TData = AuthServiceGetByUserLoginDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useAuthServiceGetByUserLoginKey = "AuthServiceGetByUserLogin";
export const UseAuthServiceGetByUserLoginKeyFn = (queryKey?: Array<unknown>) => [
  useAuthServiceGetByUserLoginKey,
  ...(queryKey ?? []),
];
export type PatientServiceGetByUserContactsDefaultResponse = Awaited<
  ReturnType<typeof PatientService.getByUserContacts>
>;
export type PatientServiceGetByUserContactsQueryResult<
  TData = PatientServiceGetByUserContactsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetByUserContactsKey = "PatientServiceGetByUserContacts";
export const UsePatientServiceGetByUserContactsKeyFn = (
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [usePatientServiceGetByUserContactsKey, ...(queryKey ?? [{ limit, order, page }])];
export type PatientServiceGetByUserAddressesDefaultResponse = Awaited<
  ReturnType<typeof PatientService.getByUserAddresses>
>;
export type PatientServiceGetByUserAddressesQueryResult<
  TData = PatientServiceGetByUserAddressesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetByUserAddressesKey = "PatientServiceGetByUserAddresses";
export const UsePatientServiceGetByUserAddressesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [usePatientServiceGetByUserAddressesKey, ...(queryKey ?? [{ limit, main, order, page }])];
export type PatientServiceGetPatientDefaultResponse = Awaited<ReturnType<typeof PatientService.getPatient>>;
export type PatientServiceGetPatientQueryResult<
  TData = PatientServiceGetPatientDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetPatientKey = "PatientServiceGetPatient";
export const UsePatientServiceGetPatientKeyFn = (queryKey?: Array<unknown>) => [
  usePatientServiceGetPatientKey,
  ...(queryKey ?? []),
];
export type PatientServiceGetPatientAppointmentsDefaultResponse = Awaited<
  ReturnType<typeof PatientService.getPatientAppointments>
>;
export type PatientServiceGetPatientAppointmentsQueryResult<
  TData = PatientServiceGetPatientAppointmentsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetPatientAppointmentsKey = "PatientServiceGetPatientAppointments";
export const UsePatientServiceGetPatientAppointmentsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [
  usePatientServiceGetPatientAppointmentsKey,
  ...(queryKey ?? [{ date, divide, limit, name, order, page, sort, surname }]),
];
export type PatientServiceGetPatientAppointmentsByIdDefaultResponse = Awaited<
  ReturnType<typeof PatientService.getPatientAppointmentsById>
>;
export type PatientServiceGetPatientAppointmentsByIdQueryResult<
  TData = PatientServiceGetPatientAppointmentsByIdDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetPatientAppointmentsByIdKey = "PatientServiceGetPatientAppointmentsById";
export const UsePatientServiceGetPatientAppointmentsByIdKeyFn = (queryKey?: Array<unknown>) => [
  usePatientServiceGetPatientAppointmentsByIdKey,
  ...(queryKey ?? []),
];
export type PatientServiceGetPatientRatingsDefaultResponse = Awaited<
  ReturnType<typeof PatientService.getPatientRatings>
>;
export type PatientServiceGetPatientRatingsQueryResult<
  TData = PatientServiceGetPatientRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetPatientRatingsKey = "PatientServiceGetPatientRatings";
export const UsePatientServiceGetPatientRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [usePatientServiceGetPatientRatingsKey, ...(queryKey ?? [{ limit, name, order, page, sort, surname }])];
export type PatientServiceGetPatientRatingsByIdDefaultResponse = Awaited<
  ReturnType<typeof PatientService.getPatientRatingsById>
>;
export type PatientServiceGetPatientRatingsByIdQueryResult<
  TData = PatientServiceGetPatientRatingsByIdDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetPatientRatingsByIdKey = "PatientServiceGetPatientRatingsById";
export const UsePatientServiceGetPatientRatingsByIdKeyFn = (queryKey?: Array<unknown>) => [
  usePatientServiceGetPatientRatingsByIdKey,
  ...(queryKey ?? []),
];
export type PatientServiceGetPatientLikesDefaultResponse = Awaited<ReturnType<typeof PatientService.getPatientLikes>>;
export type PatientServiceGetPatientLikesQueryResult<
  TData = PatientServiceGetPatientLikesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const usePatientServiceGetPatientLikesKey = "PatientServiceGetPatientLikes";
export const UsePatientServiceGetPatientLikesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [usePatientServiceGetPatientLikesKey, ...(queryKey ?? [{ focus, limit, name, order, page, sort, surname }])];
export type DoctorServiceGetByUserContactsDefaultResponse = Awaited<ReturnType<typeof DoctorService.getByUserContacts>>;
export type DoctorServiceGetByUserContactsQueryResult<
  TData = DoctorServiceGetByUserContactsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetByUserContactsKey = "DoctorServiceGetByUserContacts";
export const UseDoctorServiceGetByUserContactsKeyFn = (
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetByUserContactsKey, ...(queryKey ?? [{ limit, order, page }])];
export type DoctorServiceGetByUserAddressesDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getByUserAddresses>
>;
export type DoctorServiceGetByUserAddressesQueryResult<
  TData = DoctorServiceGetByUserAddressesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetByUserAddressesKey = "DoctorServiceGetByUserAddresses";
export const UseDoctorServiceGetByUserAddressesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetByUserAddressesKey, ...(queryKey ?? [{ limit, main, order, page }])];
export type DoctorServiceGetDoctorDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDoctor>>;
export type DoctorServiceGetDoctorQueryResult<
  TData = DoctorServiceGetDoctorDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorKey = "DoctorServiceGetDoctor";
export const UseDoctorServiceGetDoctorKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorServiceGetDoctorKey,
  ...(queryKey ?? []),
];
export type DoctorServiceGetDoctorHoursDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDoctorHours>>;
export type DoctorServiceGetDoctorHoursQueryResult<
  TData = DoctorServiceGetDoctorHoursDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorHoursKey = "DoctorServiceGetDoctorHours";
export const UseDoctorServiceGetDoctorHoursKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorServiceGetDoctorHoursKey,
  ...(queryKey ?? []),
];
export type DoctorServiceGetDoctorHoursExceptionsDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorHoursExceptions>
>;
export type DoctorServiceGetDoctorHoursExceptionsQueryResult<
  TData = DoctorServiceGetDoctorHoursExceptionsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorHoursExceptionsKey = "DoctorServiceGetDoctorHoursExceptions";
export const UseDoctorServiceGetDoctorHoursExceptionsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorHoursExceptionsKey, ...(queryKey ?? [{ history, limit, order, page }])];
export type DoctorServiceGetDoctorAppointmentsDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorAppointments>
>;
export type DoctorServiceGetDoctorAppointmentsQueryResult<
  TData = DoctorServiceGetDoctorAppointmentsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorAppointmentsKey = "DoctorServiceGetDoctorAppointments";
export const UseDoctorServiceGetDoctorAppointmentsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorAppointmentsKey, ...(queryKey ?? [{ date, divide, limit, order, page, service, sort }])];
export type DoctorServiceGetDoctorServicesDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDoctorServices>>;
export type DoctorServiceGetDoctorServicesQueryResult<
  TData = DoctorServiceGetDoctorServicesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorServicesKey = "DoctorServiceGetDoctorServices";
export const UseDoctorServiceGetDoctorServicesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorServicesKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorServiceGetDoctorRatingsDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDoctorRatings>>;
export type DoctorServiceGetDoctorRatingsQueryResult<
  TData = DoctorServiceGetDoctorRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorRatingsKey = "DoctorServiceGetDoctorRatings";
export const UseDoctorServiceGetDoctorRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorRatingsKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorServiceGetDoctorByIdDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDoctorById>>;
export type DoctorServiceGetDoctorByIdQueryResult<
  TData = DoctorServiceGetDoctorByIdDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdKey = "DoctorServiceGetDoctorById";
export const UseDoctorServiceGetDoctorByIdKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorServiceGetDoctorByIdKey,
  ...(queryKey ?? []),
];
export type DoctorServiceGetDoctorByIdHoursDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdHours>
>;
export type DoctorServiceGetDoctorByIdHoursQueryResult<
  TData = DoctorServiceGetDoctorByIdHoursDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdHoursKey = "DoctorServiceGetDoctorByIdHours";
export const UseDoctorServiceGetDoctorByIdHoursKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorServiceGetDoctorByIdHoursKey,
  ...(queryKey ?? []),
];
export type DoctorServiceGetDoctorByIdHoursExceptionsDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdHoursExceptions>
>;
export type DoctorServiceGetDoctorByIdHoursExceptionsQueryResult<
  TData = DoctorServiceGetDoctorByIdHoursExceptionsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdHoursExceptionsKey = "DoctorServiceGetDoctorByIdHoursExceptions";
export const UseDoctorServiceGetDoctorByIdHoursExceptionsKeyFn = (
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorByIdHoursExceptionsKey, ...(queryKey ?? [{ limit, order, page }])];
export type DoctorServiceGetDoctorByIdTimeslotsDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdTimeslots>
>;
export type DoctorServiceGetDoctorByIdTimeslotsQueryResult<
  TData = DoctorServiceGetDoctorByIdTimeslotsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdTimeslotsKey = "DoctorServiceGetDoctorByIdTimeslots";
export const UseDoctorServiceGetDoctorByIdTimeslotsKeyFn = (
  {
    date,
  }: {
    date: string;
  },
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorByIdTimeslotsKey, ...(queryKey ?? [{ date }])];
export type DoctorServiceGetDoctorByIdServicesDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdServices>
>;
export type DoctorServiceGetDoctorByIdServicesQueryResult<
  TData = DoctorServiceGetDoctorByIdServicesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdServicesKey = "DoctorServiceGetDoctorByIdServices";
export const UseDoctorServiceGetDoctorByIdServicesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorByIdServicesKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorServiceGetDoctorByIdAddressesDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdAddresses>
>;
export type DoctorServiceGetDoctorByIdAddressesQueryResult<
  TData = DoctorServiceGetDoctorByIdAddressesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdAddressesKey = "DoctorServiceGetDoctorByIdAddresses";
export const UseDoctorServiceGetDoctorByIdAddressesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorByIdAddressesKey, ...(queryKey ?? [{ limit, main, order, page }])];
export type DoctorServiceGetDoctorByIdContactsDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdContacts>
>;
export type DoctorServiceGetDoctorByIdContactsQueryResult<
  TData = DoctorServiceGetDoctorByIdContactsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdContactsKey = "DoctorServiceGetDoctorByIdContacts";
export const UseDoctorServiceGetDoctorByIdContactsKeyFn = (
  {
    limit,
    page,
  }: {
    limit?: number;
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorByIdContactsKey, ...(queryKey ?? [{ limit, page }])];
export type DoctorServiceGetDoctorByIdRatingsDefaultResponse = Awaited<
  ReturnType<typeof DoctorService.getDoctorByIdRatings>
>;
export type DoctorServiceGetDoctorByIdRatingsQueryResult<
  TData = DoctorServiceGetDoctorByIdRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorByIdRatingsKey = "DoctorServiceGetDoctorByIdRatings";
export const UseDoctorServiceGetDoctorByIdRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorServiceGetDoctorByIdRatingsKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorServiceGetDoctorSearchDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDoctorSearch>>;
export type DoctorServiceGetDoctorSearchQueryResult<
  TData = DoctorServiceGetDoctorSearchDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDoctorSearchKey = "DoctorServiceGetDoctorSearch";
export const UseDoctorServiceGetDoctorSearchKeyFn = (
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
  queryKey?: Array<unknown>,
) => [
  useDoctorServiceGetDoctorSearchKey,
  ...(queryKey ?? [{ city, focus, limit, name, order, page, sort, state, street, surname, zip }]),
];
export type DoctorServiceGetDataFocusDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDataFocus>>;
export type DoctorServiceGetDataFocusQueryResult<
  TData = DoctorServiceGetDataFocusDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDataFocusKey = "DoctorServiceGetDataFocus";
export const UseDoctorServiceGetDataFocusKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorServiceGetDataFocusKey,
  ...(queryKey ?? []),
];
export type DoctorServiceGetDataCityDefaultResponse = Awaited<ReturnType<typeof DoctorService.getDataCity>>;
export type DoctorServiceGetDataCityQueryResult<
  TData = DoctorServiceGetDataCityDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorServiceGetDataCityKey = "DoctorServiceGetDataCity";
export const UseDoctorServiceGetDataCityKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorServiceGetDataCityKey,
  ...(queryKey ?? []),
];
export type DoctorPrivateServiceGetByUserContactsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getByUserContacts>
>;
export type DoctorPrivateServiceGetByUserContactsQueryResult<
  TData = DoctorPrivateServiceGetByUserContactsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetByUserContactsKey = "DoctorPrivateServiceGetByUserContacts";
export const UseDoctorPrivateServiceGetByUserContactsKeyFn = (
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [useDoctorPrivateServiceGetByUserContactsKey, ...(queryKey ?? [{ limit, order, page }])];
export type DoctorPrivateServiceGetByUserAddressesDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getByUserAddresses>
>;
export type DoctorPrivateServiceGetByUserAddressesQueryResult<
  TData = DoctorPrivateServiceGetByUserAddressesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetByUserAddressesKey = "DoctorPrivateServiceGetByUserAddresses";
export const UseDoctorPrivateServiceGetByUserAddressesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPrivateServiceGetByUserAddressesKey, ...(queryKey ?? [{ limit, main, order, page }])];
export type DoctorPrivateServiceGetDoctorDefaultResponse = Awaited<ReturnType<typeof DoctorPrivateService.getDoctor>>;
export type DoctorPrivateServiceGetDoctorQueryResult<
  TData = DoctorPrivateServiceGetDoctorDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetDoctorKey = "DoctorPrivateServiceGetDoctor";
export const UseDoctorPrivateServiceGetDoctorKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorPrivateServiceGetDoctorKey,
  ...(queryKey ?? []),
];
export type DoctorPrivateServiceGetDoctorHoursDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getDoctorHours>
>;
export type DoctorPrivateServiceGetDoctorHoursQueryResult<
  TData = DoctorPrivateServiceGetDoctorHoursDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetDoctorHoursKey = "DoctorPrivateServiceGetDoctorHours";
export const UseDoctorPrivateServiceGetDoctorHoursKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorPrivateServiceGetDoctorHoursKey,
  ...(queryKey ?? []),
];
export type DoctorPrivateServiceGetDoctorHoursExceptionsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getDoctorHoursExceptions>
>;
export type DoctorPrivateServiceGetDoctorHoursExceptionsQueryResult<
  TData = DoctorPrivateServiceGetDoctorHoursExceptionsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetDoctorHoursExceptionsKey = "DoctorPrivateServiceGetDoctorHoursExceptions";
export const UseDoctorPrivateServiceGetDoctorHoursExceptionsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPrivateServiceGetDoctorHoursExceptionsKey, ...(queryKey ?? [{ history, limit, order, page }])];
export type DoctorPrivateServiceGetDoctorAppointmentsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getDoctorAppointments>
>;
export type DoctorPrivateServiceGetDoctorAppointmentsQueryResult<
  TData = DoctorPrivateServiceGetDoctorAppointmentsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetDoctorAppointmentsKey = "DoctorPrivateServiceGetDoctorAppointments";
export const UseDoctorPrivateServiceGetDoctorAppointmentsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [
  useDoctorPrivateServiceGetDoctorAppointmentsKey,
  ...(queryKey ?? [{ date, divide, limit, order, page, service, sort }]),
];
export type DoctorPrivateServiceGetDoctorServicesDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getDoctorServices>
>;
export type DoctorPrivateServiceGetDoctorServicesQueryResult<
  TData = DoctorPrivateServiceGetDoctorServicesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetDoctorServicesKey = "DoctorPrivateServiceGetDoctorServices";
export const UseDoctorPrivateServiceGetDoctorServicesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPrivateServiceGetDoctorServicesKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorPrivateServiceGetDoctorRatingsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPrivateService.getDoctorRatings>
>;
export type DoctorPrivateServiceGetDoctorRatingsQueryResult<
  TData = DoctorPrivateServiceGetDoctorRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPrivateServiceGetDoctorRatingsKey = "DoctorPrivateServiceGetDoctorRatings";
export const UseDoctorPrivateServiceGetDoctorRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPrivateServiceGetDoctorRatingsKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type AppointmentServiceGetPatientAppointmentsDefaultResponse = Awaited<
  ReturnType<typeof AppointmentService.getPatientAppointments>
>;
export type AppointmentServiceGetPatientAppointmentsQueryResult<
  TData = AppointmentServiceGetPatientAppointmentsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useAppointmentServiceGetPatientAppointmentsKey = "AppointmentServiceGetPatientAppointments";
export const UseAppointmentServiceGetPatientAppointmentsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [
  useAppointmentServiceGetPatientAppointmentsKey,
  ...(queryKey ?? [{ date, divide, limit, name, order, page, sort, surname }]),
];
export type AppointmentServiceGetPatientAppointmentsByIdDefaultResponse = Awaited<
  ReturnType<typeof AppointmentService.getPatientAppointmentsById>
>;
export type AppointmentServiceGetPatientAppointmentsByIdQueryResult<
  TData = AppointmentServiceGetPatientAppointmentsByIdDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useAppointmentServiceGetPatientAppointmentsByIdKey = "AppointmentServiceGetPatientAppointmentsById";
export const UseAppointmentServiceGetPatientAppointmentsByIdKeyFn = (queryKey?: Array<unknown>) => [
  useAppointmentServiceGetPatientAppointmentsByIdKey,
  ...(queryKey ?? []),
];
export type AppointmentServiceGetDoctorAppointmentsDefaultResponse = Awaited<
  ReturnType<typeof AppointmentService.getDoctorAppointments>
>;
export type AppointmentServiceGetDoctorAppointmentsQueryResult<
  TData = AppointmentServiceGetDoctorAppointmentsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useAppointmentServiceGetDoctorAppointmentsKey = "AppointmentServiceGetDoctorAppointments";
export const UseAppointmentServiceGetDoctorAppointmentsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [
  useAppointmentServiceGetDoctorAppointmentsKey,
  ...(queryKey ?? [{ date, divide, limit, order, page, service, sort }]),
];
export type RatingServiceGetPatientRatingsDefaultResponse = Awaited<ReturnType<typeof RatingService.getPatientRatings>>;
export type RatingServiceGetPatientRatingsQueryResult<
  TData = RatingServiceGetPatientRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useRatingServiceGetPatientRatingsKey = "RatingServiceGetPatientRatings";
export const UseRatingServiceGetPatientRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useRatingServiceGetPatientRatingsKey, ...(queryKey ?? [{ limit, name, order, page, sort, surname }])];
export type RatingServiceGetPatientRatingsByIdDefaultResponse = Awaited<
  ReturnType<typeof RatingService.getPatientRatingsById>
>;
export type RatingServiceGetPatientRatingsByIdQueryResult<
  TData = RatingServiceGetPatientRatingsByIdDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useRatingServiceGetPatientRatingsByIdKey = "RatingServiceGetPatientRatingsById";
export const UseRatingServiceGetPatientRatingsByIdKeyFn = (queryKey?: Array<unknown>) => [
  useRatingServiceGetPatientRatingsByIdKey,
  ...(queryKey ?? []),
];
export type RatingServiceGetDoctorRatingsDefaultResponse = Awaited<ReturnType<typeof RatingService.getDoctorRatings>>;
export type RatingServiceGetDoctorRatingsQueryResult<
  TData = RatingServiceGetDoctorRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useRatingServiceGetDoctorRatingsKey = "RatingServiceGetDoctorRatings";
export const UseRatingServiceGetDoctorRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useRatingServiceGetDoctorRatingsKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorPublicServiceGetDoctorByIdDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorById>
>;
export type DoctorPublicServiceGetDoctorByIdQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdKey = "DoctorPublicServiceGetDoctorById";
export const UseDoctorPublicServiceGetDoctorByIdKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorPublicServiceGetDoctorByIdKey,
  ...(queryKey ?? []),
];
export type DoctorPublicServiceGetDoctorByIdHoursDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdHours>
>;
export type DoctorPublicServiceGetDoctorByIdHoursQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdHoursDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdHoursKey = "DoctorPublicServiceGetDoctorByIdHours";
export const UseDoctorPublicServiceGetDoctorByIdHoursKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorPublicServiceGetDoctorByIdHoursKey,
  ...(queryKey ?? []),
];
export type DoctorPublicServiceGetDoctorByIdHoursExceptionsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdHoursExceptions>
>;
export type DoctorPublicServiceGetDoctorByIdHoursExceptionsQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdHoursExceptionsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdHoursExceptionsKey = "DoctorPublicServiceGetDoctorByIdHoursExceptions";
export const UseDoctorPublicServiceGetDoctorByIdHoursExceptionsKeyFn = (
  {
    limit,
    order,
    page,
  }: {
    limit?: number;
    order?: "asc" | "desc";
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [useDoctorPublicServiceGetDoctorByIdHoursExceptionsKey, ...(queryKey ?? [{ limit, order, page }])];
export type DoctorPublicServiceGetDoctorByIdTimeslotsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdTimeslots>
>;
export type DoctorPublicServiceGetDoctorByIdTimeslotsQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdTimeslotsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdTimeslotsKey = "DoctorPublicServiceGetDoctorByIdTimeslots";
export const UseDoctorPublicServiceGetDoctorByIdTimeslotsKeyFn = (
  {
    date,
  }: {
    date: string;
  },
  queryKey?: Array<unknown>,
) => [useDoctorPublicServiceGetDoctorByIdTimeslotsKey, ...(queryKey ?? [{ date }])];
export type DoctorPublicServiceGetDoctorByIdServicesDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdServices>
>;
export type DoctorPublicServiceGetDoctorByIdServicesQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdServicesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdServicesKey = "DoctorPublicServiceGetDoctorByIdServices";
export const UseDoctorPublicServiceGetDoctorByIdServicesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPublicServiceGetDoctorByIdServicesKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorPublicServiceGetDoctorByIdAddressesDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdAddresses>
>;
export type DoctorPublicServiceGetDoctorByIdAddressesQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdAddressesDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdAddressesKey = "DoctorPublicServiceGetDoctorByIdAddresses";
export const UseDoctorPublicServiceGetDoctorByIdAddressesKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPublicServiceGetDoctorByIdAddressesKey, ...(queryKey ?? [{ limit, main, order, page }])];
export type DoctorPublicServiceGetDoctorByIdContactsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdContacts>
>;
export type DoctorPublicServiceGetDoctorByIdContactsQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdContactsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdContactsKey = "DoctorPublicServiceGetDoctorByIdContacts";
export const UseDoctorPublicServiceGetDoctorByIdContactsKeyFn = (
  {
    limit,
    page,
  }: {
    limit?: number;
    page?: number;
  } = {},
  queryKey?: Array<unknown>,
) => [useDoctorPublicServiceGetDoctorByIdContactsKey, ...(queryKey ?? [{ limit, page }])];
export type DoctorPublicServiceGetDoctorByIdRatingsDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDoctorByIdRatings>
>;
export type DoctorPublicServiceGetDoctorByIdRatingsQueryResult<
  TData = DoctorPublicServiceGetDoctorByIdRatingsDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDoctorByIdRatingsKey = "DoctorPublicServiceGetDoctorByIdRatings";
export const UseDoctorPublicServiceGetDoctorByIdRatingsKeyFn = (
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
  queryKey?: Array<unknown>,
) => [useDoctorPublicServiceGetDoctorByIdRatingsKey, ...(queryKey ?? [{ limit, order, page, sort }])];
export type DoctorPublicServiceGetDataFocusDefaultResponse = Awaited<
  ReturnType<typeof DoctorPublicService.getDataFocus>
>;
export type DoctorPublicServiceGetDataFocusQueryResult<
  TData = DoctorPublicServiceGetDataFocusDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDataFocusKey = "DoctorPublicServiceGetDataFocus";
export const UseDoctorPublicServiceGetDataFocusKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorPublicServiceGetDataFocusKey,
  ...(queryKey ?? []),
];
export type DoctorPublicServiceGetDataCityDefaultResponse = Awaited<ReturnType<typeof DoctorPublicService.getDataCity>>;
export type DoctorPublicServiceGetDataCityQueryResult<
  TData = DoctorPublicServiceGetDataCityDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDoctorPublicServiceGetDataCityKey = "DoctorPublicServiceGetDataCity";
export const UseDoctorPublicServiceGetDataCityKeyFn = (queryKey?: Array<unknown>) => [
  useDoctorPublicServiceGetDataCityKey,
  ...(queryKey ?? []),
];
export type SearchServiceGetDoctorSearchDefaultResponse = Awaited<ReturnType<typeof SearchService.getDoctorSearch>>;
export type SearchServiceGetDoctorSearchQueryResult<
  TData = SearchServiceGetDoctorSearchDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useSearchServiceGetDoctorSearchKey = "SearchServiceGetDoctorSearch";
export const UseSearchServiceGetDoctorSearchKeyFn = (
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
  queryKey?: Array<unknown>,
) => [
  useSearchServiceGetDoctorSearchKey,
  ...(queryKey ?? [{ city, focus, limit, name, order, page, sort, state, street, surname, zip }]),
];
export type CdnServiceGetUserByUserIdProfilePictureDefaultResponse = Awaited<
  ReturnType<typeof CdnService.getUserByUserIdProfilePicture>
>;
export type CdnServiceGetUserByUserIdProfilePictureQueryResult<
  TData = CdnServiceGetUserByUserIdProfilePictureDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useCdnServiceGetUserByUserIdProfilePictureKey = "CdnServiceGetUserByUserIdProfilePicture";
export const UseCdnServiceGetUserByUserIdProfilePictureKeyFn = (queryKey?: Array<unknown>) => [
  useCdnServiceGetUserByUserIdProfilePictureKey,
  ...(queryKey ?? []),
];
export type DataServiceGetDataEnumByNameByLocaleDefaultResponse = Awaited<
  ReturnType<typeof DataService.getDataEnumByNameByLocale>
>;
export type DataServiceGetDataEnumByNameByLocaleQueryResult<
  TData = DataServiceGetDataEnumByNameByLocaleDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDataServiceGetDataEnumByNameByLocaleKey = "DataServiceGetDataEnumByNameByLocale";
export const UseDataServiceGetDataEnumByNameByLocaleKeyFn = (queryKey?: Array<unknown>) => [
  useDataServiceGetDataEnumByNameByLocaleKey,
  ...(queryKey ?? []),
];
export type DataServiceGetDataFocusDefaultResponse = Awaited<ReturnType<typeof DataService.getDataFocus>>;
export type DataServiceGetDataFocusQueryResult<
  TData = DataServiceGetDataFocusDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDataServiceGetDataFocusKey = "DataServiceGetDataFocus";
export const UseDataServiceGetDataFocusKeyFn = (queryKey?: Array<unknown>) => [
  useDataServiceGetDataFocusKey,
  ...(queryKey ?? []),
];
export type DataServiceGetDataCityDefaultResponse = Awaited<ReturnType<typeof DataService.getDataCity>>;
export type DataServiceGetDataCityQueryResult<
  TData = DataServiceGetDataCityDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>;
export const useDataServiceGetDataCityKey = "DataServiceGetDataCity";
export const UseDataServiceGetDataCityKeyFn = (queryKey?: Array<unknown>) => [
  useDataServiceGetDataCityKey,
  ...(queryKey ?? []),
];
export type AuthServicePostByUserLoginMutationResult = Awaited<ReturnType<typeof AuthService.postByUserLogin>>;
export type AuthServicePostPatientRegisterMutationResult = Awaited<ReturnType<typeof AuthService.postPatientRegister>>;
export type AuthServicePostDoctorRegisterMutationResult = Awaited<ReturnType<typeof AuthService.postDoctorRegister>>;
export type PatientServicePostByUserContactsMutationResult = Awaited<
  ReturnType<typeof PatientService.postByUserContacts>
>;
export type PatientServicePostByUserAddressesMutationResult = Awaited<
  ReturnType<typeof PatientService.postByUserAddresses>
>;
export type PatientServicePostPatientRegisterMutationResult = Awaited<
  ReturnType<typeof PatientService.postPatientRegister>
>;
export type PatientServicePostPatientDeleteMutationResult = Awaited<
  ReturnType<typeof PatientService.postPatientDelete>
>;
export type PatientServicePostPatientAppointmentsMutationResult = Awaited<
  ReturnType<typeof PatientService.postPatientAppointments>
>;
export type PatientServicePostPatientLikesByDoctorIdMutationResult = Awaited<
  ReturnType<typeof PatientService.postPatientLikesByDoctorId>
>;
export type PatientServicePostGuestAppointmentsMutationResult = Awaited<
  ReturnType<typeof PatientService.postGuestAppointments>
>;
export type DoctorServicePostByUserContactsMutationResult = Awaited<
  ReturnType<typeof DoctorService.postByUserContacts>
>;
export type DoctorServicePostByUserAddressesMutationResult = Awaited<
  ReturnType<typeof DoctorService.postByUserAddresses>
>;
export type DoctorServicePostDoctorRegisterMutationResult = Awaited<
  ReturnType<typeof DoctorService.postDoctorRegister>
>;
export type DoctorServicePostDoctorDeleteMutationResult = Awaited<ReturnType<typeof DoctorService.postDoctorDelete>>;
export type DoctorServicePostDoctorHoursMutationResult = Awaited<ReturnType<typeof DoctorService.postDoctorHours>>;
export type DoctorServicePostDoctorHoursDeleteMutationResult = Awaited<
  ReturnType<typeof DoctorService.postDoctorHoursDelete>
>;
export type DoctorServicePostDoctorHoursExceptionsMutationResult = Awaited<
  ReturnType<typeof DoctorService.postDoctorHoursExceptions>
>;
export type DoctorServicePostDoctorAppointmentsDeleteMutationResult = Awaited<
  ReturnType<typeof DoctorService.postDoctorAppointmentsDelete>
>;
export type DoctorServicePostDoctorServicesMutationResult = Awaited<
  ReturnType<typeof DoctorService.postDoctorServices>
>;
export type DoctorPrivateServicePostByUserContactsMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postByUserContacts>
>;
export type DoctorPrivateServicePostByUserAddressesMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postByUserAddresses>
>;
export type DoctorPrivateServicePostDoctorRegisterMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorRegister>
>;
export type DoctorPrivateServicePostDoctorDeleteMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorDelete>
>;
export type DoctorPrivateServicePostDoctorHoursMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorHours>
>;
export type DoctorPrivateServicePostDoctorHoursDeleteMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorHoursDelete>
>;
export type DoctorPrivateServicePostDoctorHoursExceptionsMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorHoursExceptions>
>;
export type DoctorPrivateServicePostDoctorAppointmentsDeleteMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorAppointmentsDelete>
>;
export type DoctorPrivateServicePostDoctorServicesMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.postDoctorServices>
>;
export type AppointmentServicePostPatientAppointmentsMutationResult = Awaited<
  ReturnType<typeof AppointmentService.postPatientAppointments>
>;
export type AppointmentServicePostGuestAppointmentsMutationResult = Awaited<
  ReturnType<typeof AppointmentService.postGuestAppointments>
>;
export type AppointmentServicePostDoctorAppointmentsDeleteMutationResult = Awaited<
  ReturnType<typeof AppointmentService.postDoctorAppointmentsDelete>
>;
export type CdnServicePostUserByUserIdProfilePictureMutationResult = Awaited<
  ReturnType<typeof CdnService.postUserByUserIdProfilePicture>
>;
export type AuthServicePutByUserLoginMutationResult = Awaited<ReturnType<typeof AuthService.putByUserLogin>>;
export type PatientServicePutByUserLoginMutationResult = Awaited<ReturnType<typeof PatientService.putByUserLogin>>;
export type PatientServicePutByUserContactsMutationResult = Awaited<
  ReturnType<typeof PatientService.putByUserContacts>
>;
export type PatientServicePutByUserAddressesMutationResult = Awaited<
  ReturnType<typeof PatientService.putByUserAddresses>
>;
export type PatientServicePutPatientMutationResult = Awaited<ReturnType<typeof PatientService.putPatient>>;
export type DoctorServicePutByUserLoginMutationResult = Awaited<ReturnType<typeof DoctorService.putByUserLogin>>;
export type DoctorServicePutByUserContactsMutationResult = Awaited<ReturnType<typeof DoctorService.putByUserContacts>>;
export type DoctorServicePutByUserAddressesMutationResult = Awaited<
  ReturnType<typeof DoctorService.putByUserAddresses>
>;
export type DoctorServicePutDoctorMutationResult = Awaited<ReturnType<typeof DoctorService.putDoctor>>;
export type DoctorServicePutDoctorHoursMutationResult = Awaited<ReturnType<typeof DoctorService.putDoctorHours>>;
export type DoctorServicePutDoctorHoursExceptionsMutationResult = Awaited<
  ReturnType<typeof DoctorService.putDoctorHoursExceptions>
>;
export type DoctorServicePutDoctorAppointmentsMutationResult = Awaited<
  ReturnType<typeof DoctorService.putDoctorAppointments>
>;
export type DoctorServicePutDoctorServicesMutationResult = Awaited<ReturnType<typeof DoctorService.putDoctorServices>>;
export type DoctorPrivateServicePutByUserContactsMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.putByUserContacts>
>;
export type DoctorPrivateServicePutByUserAddressesMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.putByUserAddresses>
>;
export type DoctorPrivateServicePutDoctorMutationResult = Awaited<ReturnType<typeof DoctorPrivateService.putDoctor>>;
export type DoctorPrivateServicePutDoctorHoursMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.putDoctorHours>
>;
export type DoctorPrivateServicePutDoctorHoursExceptionsMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.putDoctorHoursExceptions>
>;
export type DoctorPrivateServicePutDoctorAppointmentsMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.putDoctorAppointments>
>;
export type DoctorPrivateServicePutDoctorServicesMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.putDoctorServices>
>;
export type AppointmentServicePutDoctorAppointmentsMutationResult = Awaited<
  ReturnType<typeof AppointmentService.putDoctorAppointments>
>;
export type PatientServiceDeleteByUserContactsByIdMutationResult = Awaited<
  ReturnType<typeof PatientService.deleteByUserContactsById>
>;
export type PatientServiceDeleteByUserAddressesByIdMutationResult = Awaited<
  ReturnType<typeof PatientService.deleteByUserAddressesById>
>;
export type PatientServiceDeletePatientAppointmentsByIdMutationResult = Awaited<
  ReturnType<typeof PatientService.deletePatientAppointmentsById>
>;
export type PatientServiceDeletePatientLikesByDoctorIdMutationResult = Awaited<
  ReturnType<typeof PatientService.deletePatientLikesByDoctorId>
>;
export type DoctorServiceDeleteByUserContactsByIdMutationResult = Awaited<
  ReturnType<typeof DoctorService.deleteByUserContactsById>
>;
export type DoctorServiceDeleteByUserAddressesByIdMutationResult = Awaited<
  ReturnType<typeof DoctorService.deleteByUserAddressesById>
>;
export type DoctorServiceDeleteDoctorHoursExceptionsByIdMutationResult = Awaited<
  ReturnType<typeof DoctorService.deleteDoctorHoursExceptionsById>
>;
export type DoctorServiceDeleteDoctorServicesByIdMutationResult = Awaited<
  ReturnType<typeof DoctorService.deleteDoctorServicesById>
>;
export type DoctorPrivateServiceDeleteByUserContactsByIdMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.deleteByUserContactsById>
>;
export type DoctorPrivateServiceDeleteByUserAddressesByIdMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.deleteByUserAddressesById>
>;
export type DoctorPrivateServiceDeleteDoctorHoursExceptionsByIdMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.deleteDoctorHoursExceptionsById>
>;
export type DoctorPrivateServiceDeleteDoctorServicesByIdMutationResult = Awaited<
  ReturnType<typeof DoctorPrivateService.deleteDoctorServicesById>
>;
export type AppointmentServiceDeletePatientAppointmentsByIdMutationResult = Awaited<
  ReturnType<typeof AppointmentService.deletePatientAppointmentsById>
>;
export type CdnServiceDeleteUserByUserIdProfilePictureMutationResult = Awaited<
  ReturnType<typeof CdnService.deleteUserByUserIdProfilePicture>
>;
