import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "@/components/Layout/Layout";
import HomePage from "@/pages/HomePage";
import AuthenticationLayout from "@/components/Layout/AuthenticationLayout";

const RegisterPage = lazy(() => import("@/pages/RegisterPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const PatientFavoriteDoctorsPage = lazy(() => import("@/pages/PatientFavoriteDoctorsPage"));
const PatientAppointmentsPage = lazy(() => import("@/pages/PatientAppointmentsPage"));
const UserProfilePage = lazy(() => import("@/pages/UserProfilePage"));
const DoctorPublicProfilePage = lazy(() => import("@/pages/DoctorPublicProfilePage"));
const RegisterPatient = lazy(() => import("@/components/RegisterPage/RegisterPatient"));
const RegisterDoctor = lazy(() => import("@/components/RegisterPage/RegisterDoctor"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/doctor/:doctorId",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <DoctorPublicProfilePage />
          </Suspense>
        ),
      },
      {
        path: "/account",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <UserProfilePage />
          </Suspense>
        ),
      },
      {
        path: "/appointments",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <PatientAppointmentsPage />
          </Suspense>
        ),
      },
      {
        path: "/favorite-doctors",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <PatientFavoriteDoctorsPage />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
  {
    path: "/login",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: "/register",
    element: <AuthenticationLayout />,
    children: [
      {
        path: "/register",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <RegisterPage />
          </Suspense>
        ),
      },
      {
        path: "/register/patient",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <RegisterPatient />
          </Suspense>
        ),
      },
      {
        path: "/register/doctor",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <RegisterDoctor />
          </Suspense>
        ),
      },
    ],
  },
]);

export default router;
