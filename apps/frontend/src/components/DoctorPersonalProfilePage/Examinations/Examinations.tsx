import React, { useState } from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import ExamCard from "./ExamCard";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Examinations = () => {
  const [serviceOpen, setServiceOpen] = useState(false);
  const mockUpAbsents = ["1", "2", "3"];
  return (
    <div>
      <CardContainer className="p-10 flex flex-col gap-5 items-center">
        {mockUpAbsents.map((data) => (
          <ExamCard key={data} exam="Odber krvi" duration="10" />
        ))}
        <div>
          <Modal open={serviceOpen} onOpenChange={() => setServiceOpen(false)}>
            <p>Názov vyšetrenia</p>
            <Input />
            <p>Dĺžka vyšetrenia v minútach</p>
            <Input type="number" min={1} />
            <div className="flex justify-center">
              <Button>Potvrdiť pridanie</Button>
            </div>
          </Modal>
          <Button onClick={() => setServiceOpen(true)}>Pridať vyšetrenie</Button>
        </div>
      </CardContainer>
    </div>
  );
};

export default Examinations;
