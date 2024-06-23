import React from "react";
import { Trash, Edit2 } from "lucide-react";
import CardContainer from "@/components/CardContainer/CardContainer";

function ExamCard({ exam, duration }: { exam: string; duration: string }): React.JSX.Element {
  return (
    <CardContainer className="w-90 grid grid-cols-2 gap-2 row-gap-2 p-5">
      <p>{exam}</p>
      <Trash className="cursor-pointer text-primary justify-self-end" />
      <p>Dĺžka trvania: {duration} minút</p>
      <Edit2 className="cursor-pointer justify-self-end" />
    </CardContainer>
  );
}

export default ExamCard;
