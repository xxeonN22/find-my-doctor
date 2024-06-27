import React from "react";
import { Link } from "react-router-dom";
import TopNavbarControls from "@/components/Navbar/TopNavbarControls";

interface TopNavbarProps {
  notHidden?: boolean;
  className?: string;
}

const TopNavbar: React.FC<TopNavbarProps> = ({ notHidden, className }) => (
  <nav
    className={`z-20 h-16 p-4 flex items-center justify-between ${notHidden ? "block" : "md:hidden"} bg-background sticky top-0 w-full shadow-md ${className}`}
  >
    <Link to="/">
      <h1 className="font-bold text-primary text-2xl">Find my doctor</h1>
    </Link>
    <TopNavbarControls />
  </nav>
);

export default TopNavbar;
