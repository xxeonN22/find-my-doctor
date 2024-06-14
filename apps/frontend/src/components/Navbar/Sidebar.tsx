import React from "react";
import { NavLink } from "react-router-dom";
import UserMenuIcon from "@/components/Navbar/UserMenuIcon";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";

interface SidebarProps {
  icons: {
    id: number;
    icon: React.ReactNode;
    path: string;
  }[];
}

const Sidebar = ({ icons }: SidebarProps) => (
  <nav className="hidden md:flex flex-col fixed h-screen items-center gap-10 w-20 bg-primary text-primary-foreground py-8">
    {icons.map((icon) => (
      <NavLink
        key={icon.id}
        to={icon.path}
        className={({ isActive }) =>
          isActive
            ? "relative flex items-center justify-center p-2 before:absolute before:bottom-0 before:left-1/2 before:transform before:-translate-x-1/2 before:w-full before:h-0.5 before:bg-white before:transition-all before:duration-300"
            : "relative flex items-center justify-center p-2 before:absolute before:bottom-0 before:left-1/2 before:transform before:-translate-x-1/2 before:w-full before:h-0.5 before:bg-transparent before:transition-all before:duration-300"
        }
      >
        {icon.icon}
      </NavLink>
    ))}
    <div className="mt-auto flex flex-col gap-10">
      <ThemeToggle />
      <UserMenuIcon />
    </div>
  </nav>
);

export default Sidebar;
