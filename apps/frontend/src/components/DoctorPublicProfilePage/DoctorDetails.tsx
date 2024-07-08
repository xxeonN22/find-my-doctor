import React from "react";
import { useCdnServiceGetUserByUserIdProfilePicture } from "@/api/generated/queries/queries";
import { useDoctorContext } from "@/providers/doctor-provider";

const DoctorDetails: React.FC = () => {
  const { doctorData } = useDoctorContext();

  const { data: profilePictureData } = useCdnServiceGetUserByUserIdProfilePicture(
    { userId: Number(doctorData?.userId) },
    [`profilePicture-${doctorData?.userId}`],
    { enabled: !!doctorData?.userId },
  );

  return (
    <section className="flex flex-col items-center mt-5 mb-10">
      <div className="relative w-28 h-28 rounded-full mb-3 bg-gray-200 flex items-center justify-center">
        {profilePictureData ? (
          <img
            src={profilePictureData}
            alt={`${doctorData?.user?.name} ${doctorData?.user?.surname}'s obrazok`}
            className="text-center w-full h-full object-cover rounded-full"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-center text-gray-600 p-2">
            {`${doctorData?.user?.name} ${doctorData?.user?.surname}'s obrazok`}
          </span>
        )}
      </div>
      <h2 className="text-lg font-medium">
        {doctorData?.user?.name} {doctorData?.user?.surname}
      </h2>
      <h3 className="text-muted-foreground text-sm">Špecializácia: {doctorData?.focus}</h3>
    </section>
  );
};

export default DoctorDetails;
