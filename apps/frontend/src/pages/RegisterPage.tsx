import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CaretRightIcon } from "@radix-ui/react-icons";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import { Button } from "@/components/ui/button.tsx";
import ChooseUserType from "@/components/RegisterPage/ChooseUserType";

const RegisterPage: React.FC = () => {
  const [userType, setUserType] = useState<"PATIENT" | "DOCTOR" | null>(null);

  const handleCardClick = (type: "PATIENT" | "DOCTOR" | null) => {
    setUserType(type);
  };

  return (
    <CardContainer className="w-full flex flex-col p-4">
      <h2 className="font-medium text-xl text-center mb-1">Registrácia použivateľa</h2>
      <p className="text-muted-foreground text-center">Vyberte typ použivateľa</p>
      <div className="flex flex-col sm:flex-row gap-4 my-10">
        <ChooseUserType userType={userType} handleCardClick={handleCardClick} label="Pacient" />
        <ChooseUserType userType={userType} handleCardClick={handleCardClick} label="Doktor" />
      </div>
      {userType !== null && (
        <Link to={`/register/${userType}`} className="ml-auto">
          <Button>
            Pokračovať
            <CaretRightIcon />
          </Button>
        </Link>
      )}
    </CardContainer>
  );
};

export default RegisterPage;
