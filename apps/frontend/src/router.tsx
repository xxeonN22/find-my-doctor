import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "@/components/Layout/Layout";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import Auth from "./components/Layout/Auth";

const DoctorProfilePage = lazy(() => import("@/pages/DoctorProfilePage"));
const AccountPage = lazy(() => import("@/pages/AccountPage"));
const PatientAppointmentsPage = lazy(() => import("@/pages/PatientAppointmentsPage.tsx"));
const FavoriteDoctorsPage = lazy(() => import("@/pages/FavoriteDoctors"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/Register"));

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
            <DoctorProfilePage />
          </Suspense>
        ),
      },
      {
        path: "/account",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Auth>
              <AccountPage />
            </Auth>
          </Suspense>
        ),
      },
      {
        path: "/reservations",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Auth>
              <PatientAppointmentsPage />
            </Auth>
          </Suspense>
        ),
      },
      {
        path: "/favorite-doctors",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Auth>
              <FavoriteDoctorsPage />
            </Auth>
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
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <RegisterPage />
      </Suspense>
    ),
  },
]);

export default router;
