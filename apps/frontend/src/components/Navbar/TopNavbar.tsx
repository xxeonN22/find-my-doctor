import React from "react";
import TopNavbarControls from "@/components/Navbar/TopNavbarControls";

const TopNavbar = () => (
  <nav className="h-16 px-4 flex items-center justify-between md:hidden bg-background sticky top-0 w-full shadow-md">
    <h1 className="font-bold text-primary text-2xl">Find my doctor</h1>
    <TopNavbarControls />
  </nav>
);

export default TopNavbar;
