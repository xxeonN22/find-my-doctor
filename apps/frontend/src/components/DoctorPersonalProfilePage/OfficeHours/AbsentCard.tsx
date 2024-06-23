import React from "react";
import { Trash, Edit2 } from "lucide-react";
import CardContainer from "@/components/CardContainer/CardContainer";

function AbsentCard({ startDate, endDate }: { startDate: string; endDate: string }): React.JSX.Element {
  return (
    <CardContainer className="grid grid-cols-2 gap-2 row-gap-2 justify-items-end p-5">
      <p>Začiatok: {startDate}</p>
      <Trash className="cursor-pointer text-primary" />
      <p className="justify-self-start">Koniec: {endDate}</p>
      <Edit2 className="cursor-pointer" />
    </CardContainer>
  );
}

export default AbsentCard;
