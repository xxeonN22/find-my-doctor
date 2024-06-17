import React, { useRef, useState } from "react";
import { Appointment } from "@/types/PatReservPage/Appointment";
import Modal from "@/components/Modal/Modal";
import Rating from "@/components/PatientAppointmentsPage/Rating";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface RateAppointmentProps {
  ratingAppointment: Appointment;
  setRatingAppointment: (appointment: Appointment | null) => void;
}

const RateAppointment = ({ ratingAppointment, setRatingAppointment }: RateAppointmentProps) => {
  const [rating, setRating] = useState<number>(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleAddRating = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRatingAppointment(null);
  };

  const handleCloseRatingDialog = () => {
    setRatingAppointment(null);
  };

  return (
    <Modal onOpenChange={handleCloseRatingDialog} trigger={null}>
      <form onSubmit={handleAddRating} className="flex flex-col items-center">
        <p>
          Hodnotenie pre:{" "}
          <span>
            {ratingAppointment.doctorTitle} {ratingAppointment.doctorFirstName} {ratingAppointment.doctorLastName}
          </span>
        </p>
        <Rating rating={rating} onChange={setRating} />
        <span className="self-start text-sm mb-1">Textove hodnotenie</span>
        <Textarea
          ref={textareaRef}
          id={`textarea-${ratingAppointment.id}`}
          placeholder="Vysetrenie prebehlo v poriadku.."
        />
        <Button type="submit" className="mt-5">
          Pridat hodnotenie
        </Button>
      </form>
    </Modal>
  );
};

export default RateAppointment;
