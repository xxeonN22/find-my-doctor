import React from "react";
import { Link } from "react-router-dom";
import { StarFilledIcon, HeartIcon, HeartFilledIcon, DrawingPinFilledIcon } from "@radix-ui/react-icons";
import CardContainer from "@/components/CardContainer/CardContainer";
import { useToast } from "@/components/ui/use-toast";
import { ServerDoctor } from "@/mockData/PatHomePage/doctorsdata";
import { useUser } from "@/context/UserContext";

interface DoctorCardProps {
  doctor: ServerDoctor;
}

const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const { username } = useUser();
  const { toast } = useToast();

  const handleHeartClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    if (username === "") {
      toast({
        description: "Pre pridanie doktora medzi obľúbených doktorov musíte byť prihlásený",
      });
    } else {
      toast({
        description: "Zoznam obľúbených doktorov a doktoriek bol upravený.",
      });
    }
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
              {doctor.stats.rating === 0.0 ? 0 : doctor.stats.rating.toFixed(2)}/5
            </span>
            {doctor.user.address && (
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <DrawingPinFilledIcon className="w-4 h-4 text-primary" />
                {doctor.user.address.city}
              </span>
            )}
          </div>
        </div>
        {doctor.like ? (
          <HeartFilledIcon onClick={handleHeartClick} className="text-primary self-start" />
        ) : (
          <HeartIcon onClick={handleHeartClick} className="text-primary self-start" />
        )}
      </CardContainer>
    </Link>
  );
};

export default DoctorCard;
