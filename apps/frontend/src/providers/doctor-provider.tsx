import React, { createContext, useContext, ReactNode, useMemo } from "react";

interface DoctorData {
  userId?: number;
  id: number;
  degreeAfter?: string;
  degreeBefore?: string;
  focus?: string;
  user: {
    id?: number;
    name?: string;
    surname?: string;
  };
  stats: {
    rating?: number;
  };
}

interface DoctorContextProps {
  doctorData: DoctorData | null;
}

const DoctorContext = createContext<DoctorContextProps | undefined>(undefined);

export const useDoctorContext = () => {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error("useDoctorContext must be used within a DoctorProvider");
  }
  return context;
};

interface DoctorProviderProps {
  doctorData: DoctorData;
  children: ReactNode;
}

export const DoctorProvider: React.FC<DoctorProviderProps> = ({ doctorData, children }) => {
  const value = useMemo(() => ({ doctorData }), [doctorData]);

  return <DoctorContext.Provider value={value}>{children}</DoctorContext.Provider>;
};
