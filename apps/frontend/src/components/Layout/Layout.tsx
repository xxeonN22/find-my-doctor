import React from "react";
import { HomeIcon, PersonIcon, TimerIcon, HeartIcon } from "@radix-ui/react-icons";
import { Outlet } from "react-router-dom";
import TopNavbar from "@/components/Navbar/TopNavbar";
import BottomNavbar from "@/components/Navbar/BottomNavbarMobile";
import Sidebar from "@/components/Navbar/DesktopSidebar";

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
    path: "/appointments",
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

const Layout: React.FC = () => {
  const isLoggedIn = true;
  const typeOfUser = "PATIENT";

  let iconsToShow;
  if (!isLoggedIn) {
    iconsToShow = publicIcons;
  } else if (typeOfUser === "PATIENT") {
    iconsToShow = patientIcons;
  } else {
    iconsToShow = doctorIcons;
  }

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
