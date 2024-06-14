import React from "react";
import { Link } from "react-router-dom";
import { StarFilledIcon, HeartIcon, HeartFilledIcon, DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { Doctor } from "@/types/PatHomePage/Doctor";
import CardContainer from "@/components/CardContainer/CardContainer";

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const handleHeartClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
  };

  return (
    <Link to={`/doctor/${doctor.id}`}>
      <CardContainer className="w-full p-2 flex items-center shadow-md">
        <span className="p-8 bg-slate-100 rounded-full mr-4" />
        <div className="flex-1">
          <h3 className="font-medium text-sm">
            {doctor.titleBefore} {doctor.firstName} {doctor.lastName}
          </h3>
          <p className="text-sm text-muted-foreground">{doctor.focus}</p>
          <div className="flex gap-5 mt-5">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <StarFilledIcon className="w-4 h-4 text-orange-300" />
              {doctor.rating}/5
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <DrawingPinFilledIcon className="w-4 h-4 text-primary" />
              {doctor.location}
            </span>
          </div>
        </div>
        {doctor.isLiked ? (
          <HeartFilledIcon onClick={handleHeartClick} className="text-primary self-start" />
        ) : (
          <HeartIcon onClick={handleHeartClick} className="text-primary self-start" />
        )}
      </CardContainer>
    </Link>
  );
};

export default DoctorCard;
