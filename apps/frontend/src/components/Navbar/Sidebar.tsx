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
        className={({ isActive }) => (isActive ? "p-1 border-b-2 border-white" : "")}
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
