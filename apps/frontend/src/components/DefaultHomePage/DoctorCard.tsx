import React from "react";
import { Link } from "react-router-dom";
import { StarFilledIcon, HeartIcon, HeartFilledIcon, DrawingPinFilledIcon } from "@radix-ui/react-icons";
import CardContainer from "@/components/CardContainer/CardContainer";
import { useToast } from "@/components/ui/use-toast";
import { Doctor } from "@/models/Doctor/doctor";
import { useAuth } from "@/providers/auth-provider";

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const handleHeartClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    toast({
      description: "Zoznam obľúbených doktorov a doktoriek bol upravený.",
    });
  };

  return (
    <Link to={`/doctor/${doctor.id}`}>
      <CardContainer className="w-full p-2 flex items-center shadow-md h-full">
        <span className="p-8 bg-slate-100 rounded-full mr-4" />
        <div className="flex-1">
          <h3 className="font-medium text-sm">
            {doctor.degreeBefore} {doctor.user.name} {doctor.user.surname} {doctor?.degreeAfter}
          </h3>
          <p className="text-sm text-muted-foreground">{doctor.focus}</p>
          <div className="flex gap-5 mt-5">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <StarFilledIcon className="w-4 h-4 text-orange-300" />
              {doctor.stats.rating.toFixed(2)}/5
            </span>
            {doctor.user.address && (
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <DrawingPinFilledIcon className="w-4 h-4 text-primary" />
                {doctor.user.address.city}
              </span>
            )}
          </div>
        </div>
        {isLoggedIn &&
          (doctor.like ? (
            <HeartFilledIcon onClick={handleHeartClick} className="text-primary self-start" />
          ) : (
            <HeartIcon onClick={handleHeartClick} className="text-primary self-start" />
          ))}
      </CardContainer>
    </Link>
  );
};

export default DoctorCard;
