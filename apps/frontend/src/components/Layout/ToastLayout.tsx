import React from "react";
import { Toaster } from "@/components/ui/toaster";

type ToastLayoutProps = {
  children: React.ReactNode;
};

const ToastLayout = ({ children }: ToastLayoutProps) => (
  <>
    {children}
    <Toaster />
  </>
);

export default ToastLayout;
