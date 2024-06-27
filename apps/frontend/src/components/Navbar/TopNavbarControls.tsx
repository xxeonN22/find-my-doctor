import React from "react";
import AuthNavigationMenu from "@/components/Navbar/AuthNavigationMenu";
import { ThemeToggle } from "@/components/Navbar/ThemeToggle";

const TopNavbarControls: React.FC = () => (
  <div className="inline-flex rounded-md justify-between gap-8 bg-primary text-primary-foreground p-2">
    <AuthNavigationMenu />
    <ThemeToggle />
  </div>
);

export default TopNavbarControls;
