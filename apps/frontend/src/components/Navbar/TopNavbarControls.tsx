import React from "react";
import UserMenuIcon from "@/components/Navbar/UserMenuIcon";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";

const TopNavbarControls = () => (
  <div className="inline-flex rounded-md justify-between gap-8 bg-primary text-primary-foreground p-2">
    <UserMenuIcon />
    <ThemeToggle />
  </div>
);

export default TopNavbarControls;
