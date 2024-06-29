import React from "react";
import { PersonIcon } from "@radix-ui/react-icons";
import { StethoscopeIcon } from "lucide-react";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";

type UserTypeProps = {
  userType: "PATIENT" | "DOCTOR" | null;
  handleCardClick: (userType: "PATIENT" | "DOCTOR" | null) => void;
  label: string;
};

const ChooseUserType: React.FC<UserTypeProps> = ({ userType, handleCardClick, label }) => {
  const type = label === "Pacient" ? "PATIENT" : "DOCTOR";
  const isActive = userType === type;

  const handleClick = () => {
    handleCardClick(isActive ? null : type);
  };

  return (
    <CardContainer
      className={`h-52 w-full flex flex-col gap-5 py-3 items-center justify-center shadow-md text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 ease-in-out ${isActive ? "bg-primary text-primary-foreground" : ""}`}
      onClick={handleClick}
    >
      <h3>{label}</h3>
      {label === "Doktor" ? <StethoscopeIcon className="h-20 w-20" /> : <PersonIcon className="h-20 w-20" />}
    </CardContainer>
  );
};

export default ChooseUserType;
