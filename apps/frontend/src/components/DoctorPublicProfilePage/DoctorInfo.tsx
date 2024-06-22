import React from "react";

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
        <div className="max-sm:hidden">
          <ul>
            <li>
              <span className="text-gray-400">pracovisko:</span> {doctorInfo.site}
            </li>
            <li>
              <span className="text-gray-400">emailová adresa:</span> {doctorInfo.email}
            </li>
            <li>
              <span className="text-gray-400">telefonický kontakt:</span> {doctorInfo.phone}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DoctorInfo;
