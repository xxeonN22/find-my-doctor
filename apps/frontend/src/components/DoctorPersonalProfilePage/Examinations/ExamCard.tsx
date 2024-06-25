import React, { Dispatch, SetStateAction, useState } from "react";
import { Trash, Edit2 } from "lucide-react";
import CardContainer from "@/components/CardContainer/CardContainer";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";

interface ExamCardInterface {
  exam: string;
  duration: string;
  examId: string;
  setEditService: Dispatch<SetStateAction<string | null>>;
  setServiceOpen: Dispatch<SetStateAction<boolean>>;
}

function ExamCard({ exam, duration, examId, setEditService, setServiceOpen }: ExamCardInterface): React.JSX.Element {
  const [openDelete, setOpenDelete] = useState(false);
  return (
    <CardContainer className="w-90 grid grid-cols-2 gap-2 row-gap-2 p-5">
      <Modal onOpenChange={() => setOpenDelete(false)} open={openDelete}>
        <p>Zmazať vyšetrenie {exam}?</p>
        <Button>Zmazať vyšetrenie</Button>
      </Modal>
      <p>{exam}</p>
      <Trash className="cursor-pointer text-primary justify-self-end" onClick={() => setOpenDelete(true)} />
      <p>Dĺžka trvania: {duration} minút</p>
      <Edit2
        className="cursor-pointer justify-self-end"
        onClick={() => {
          setEditService(examId);
          setServiceOpen(true);
        }}
      />
    </CardContainer>
  );
}

export default ExamCard;
