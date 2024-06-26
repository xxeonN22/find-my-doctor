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
    <div className="flex flex-col gap-5 md:flex-row items-center">
      <div className="flex flex-col items-center md:flex">
        <span className="p-20 bg-gray-100 rounded-full" />
        <h1>{`${doctorInfo.title} ${doctorInfo.name}`}</h1>
        <h2 className="text-gray-400">{doctorInfo.specialization}</h2>
      </div>
      <div className="flex flex-col gap-10">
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
