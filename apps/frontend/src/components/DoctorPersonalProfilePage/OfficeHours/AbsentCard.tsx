import React, { Dispatch, SetStateAction, useState } from "react";
import { Trash, Edit2 } from "lucide-react";
import CardContainer from "@/components/CardContainer/CardContainer";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";

function AbsentCard({
  startDate,
  startTime,
  endTime,
  exceptionId,
  setEditException,
  setExceptionOpen,
}: {
  startDate: string;
  startTime: string;
  endTime: string;
  exceptionId: string;
  setEditException: Dispatch<SetStateAction<string | null>>;
  setExceptionOpen: Dispatch<SetStateAction<boolean>>;
}): React.JSX.Element {
  const [openDelete, setOpenDelete] = useState(false);
  return (
    <CardContainer className="grid grid-cols-2 gap-2 row-gap-2 justify-items-end p-5">
      <Modal onOpenChange={() => setOpenDelete(false)} open={openDelete}>
        <p>Zmazať Neprítomnosť dňa: {startDate}?</p>
        <Button>Zmazať Neprítomnosť</Button>
      </Modal>
      <p>Dňa: {startDate}</p>
      <Trash className="cursor-pointer text-primary" onClick={() => setOpenDelete(true)} />
      <div>
        <p className="justify-self-start">od: {startTime}</p>
        <p className="justify-self-start">do: {endTime}</p>
      </div>
      <Edit2
        className="cursor-pointer"
        onClick={() => {
          setEditException(exceptionId);
          setExceptionOpen(true);
        }}
      />
    </CardContainer>
  );
}

export default AbsentCard;
