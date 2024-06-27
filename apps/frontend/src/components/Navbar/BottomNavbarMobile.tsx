import React from "react";
import { NavLink } from "react-router-dom";

interface BottomNavbarMobileProps {
  icons: {
    id: number;
    icon: React.ReactNode;
    path: string;
  }[];
}

const BottomNavbarMobile: React.FC<BottomNavbarMobileProps> = ({ icons }) => (
  <nav className="fixed bottom-0 w-full bg-primary h-16 flex items-center justify-evenly text-primary-foreground md:hidden">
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
  </nav>
);

export default BottomNavbarMobile;
