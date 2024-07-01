import React from "react";
import { RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ThemeProvider } from "@/providers/theme-provider";
import router from "@/providers/router";
import "@/index.css";
import ToastLayout from "@/components/Layout/ToastLayout";
import { AuthProvider } from "@/providers/auth-provider";

export const queryClient = new QueryClient();

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- root always exists
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="theme">
        <AuthProvider>
          <ToastLayout>
            <RouterProvider router={router} />
          </ToastLayout>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
