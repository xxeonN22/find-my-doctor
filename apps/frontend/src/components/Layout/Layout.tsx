import React, { useEffect, useState } from "react";
import { HomeIcon, PersonIcon, TimerIcon, HeartIcon } from "@radix-ui/react-icons";
import { Outlet } from "react-router-dom";
import TopNavbar from "@/components/Navbar/TopNavbar";
import BottomNavbar from "@/components/Navbar/BottomNavbar";
import Sidebar from "@/components/Navbar/Sidebar";

const ICON_SIZE = 6;

const publicIcons = [
  {
    id: 1,
    icon: <HomeIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/",
  },
];

const doctorIcons = [
  {
    id: 1,
    icon: <HomeIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/",
  },
  {
    id: 2,
    icon: <PersonIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/account",
  },
];

const patientIcons = [
  {
    id: 1,
    icon: <HomeIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/",
  },
  {
    id: 2,
    icon: <TimerIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/reservations",
  },
  {
    id: 3,
    icon: <HeartIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/favorite-doctors",
  },
  {
    id: 4,
    icon: <PersonIcon className={`h-${ICON_SIZE} w-${ICON_SIZE}`} />,
    path: "/account",
  },
];

const Layout = () => {
  const [iconsToShow, setIconsToShow] = useState(publicIcons);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        const typeOfUser = user.userType;
        if (typeOfUser === "DOCTOR") {
          setIconsToShow(doctorIcons);
        } else if (typeOfUser === "PATIENT") {
          setIconsToShow(patientIcons);
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to parse user data from localStorage", error);
        setIconsToShow(publicIcons);
      }
    } else {
      setIconsToShow(publicIcons);
    }
  }, []);

  return (
    <div className="flex flex-col">
      <TopNavbar />
      <div className="flex flex-1">
        <Sidebar icons={iconsToShow} />
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
      <BottomNavbar icons={iconsToShow} />
    </div>
  );
};

export default Layout;
