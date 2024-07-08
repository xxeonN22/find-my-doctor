import React from "react";
import { StarFilledIcon } from "@radix-ui/react-icons";
import { useDoctorContext } from "@/providers/doctor-provider";

const Rating: React.FC = () => {
  const { doctorData } = useDoctorContext();

  return (
    <div className="flex w-full justify-between">
      <p>Hodnotenia</p>
      <span className="mr-5 flex items-center gap-1 text-sm">
        <StarFilledIcon className="text-yellow-400" />
        {doctorData?.stats.rating?.toFixed(2)}/5
      </span>
    </div>
  );
};
export default Rating;
