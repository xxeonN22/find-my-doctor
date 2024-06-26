import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";

interface UserContextProps {
  username: string;
  userId: number;
  userType: "PATIENT" | "DOCTOR" | "GUEST";
  setUser: (userData: { username: string; userId: number; userType: "PATIENT" | "DOCTOR" | "GUEST" }) => void;
}

const UserContext = createContext<UserContextProps | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ username: string; userId: number; userType: "PATIENT" | "DOCTOR" | "GUEST" }>({
    username: "",
    userId: 0,
    userType: "GUEST",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const setUserContext = (userData: { username: string; userId: number; userType: "PATIENT" | "DOCTOR" | "GUEST" }) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const value = useMemo(
    () => ({
      ...user,
      setUser: setUserContext,
    }),
    [user],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
