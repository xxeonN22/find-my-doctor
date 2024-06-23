import React from "react";
import ContactInfo from "./ContactInfo";

const DoctorInfo = () => {
  const doctorInfo = {
    title: "Mudr.",
    name: "Martin Novák",
    specialization: "Alergológ",
    site: "Presov, holého 34",
    email: "vymysel@gmail.com",
    phone: "+421 987 456 123",
  };

  return (
    <div className="flex max-sm:flex-col items-center gap-2">
      <div className="rounded-3xl bg-blue-100 w-48 h-48" />
      <div className="flex flex-col gap-10">
        <div className="text-center">
          <h1>{`${doctorInfo.title} ${doctorInfo.name}`}</h1>
          <h2 className="text-gray-400">{doctorInfo.specialization}</h2>
        </div>
        <ContactInfo
          contactInfoClassName="max-sm:hidden"
          address={doctorInfo.site}
          email={doctorInfo.email}
          phone={doctorInfo.phone}
        />
      </div>
    </div>
  );
};

export default DoctorInfo;
