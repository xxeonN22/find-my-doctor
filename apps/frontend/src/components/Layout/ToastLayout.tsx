import React from "react";
import { Toaster } from "@/components/ui/toaster";

interface ToastLayoutProps {
  children: React.ReactNode;
}

const ToastLayout: React.FC<ToastLayoutProps> = ({ children }) => (
  <>
    {children}
    <Toaster />
  </>
);

export default ToastLayout;
