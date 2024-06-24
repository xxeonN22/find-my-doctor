import React, { useCallback, useMemo, useState } from "react";
import Role from "@/components/Registration/Role";
import DoctorForm from "@/components/Registration/DoctorForm";
import PatientForm from "@/components/Registration/PatientForm";

const Registration = () => {
  const [patientSelected, setPatientSelected] = useState(true);
  const [selectedRole, setSelectedRole] = useState(false);

  const registartionStep = useCallback(() => {
    let renderStep = (
      <Role
        patientSelected={patientSelected}
        setPatientSelected={setPatientSelected}
        setSelectedRole={setSelectedRole}
      />
    );
    if (selectedRole)
      renderStep = patientSelected ? (
        <PatientForm setSelectedRole={setSelectedRole} />
      ) : (
        <DoctorForm setSelectedRole={setSelectedRole} />
      );
    return renderStep;
  }, [selectedRole, patientSelected]);

  const registrationContet = useMemo(() => registartionStep(), [registartionStep]);
  return registrationContet;
};

export default Registration;
