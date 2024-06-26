import React from "react";
import { RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ToastLayout from "@/components/Layout/ToastLayout.tsx";
import { ThemeProvider } from "@/components/Theme/theme-provider";
import router from "@/router";
import "@/index.css";
import { UserProvider } from "@/context/UserContext";

const queryClient = new QueryClient();

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- root always exists
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <ToastLayout>
            <RouterProvider router={router} />
          </ToastLayout>
        </ThemeProvider>
      </UserProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
