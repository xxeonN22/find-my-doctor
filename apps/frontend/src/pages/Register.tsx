import React from "react";
import AuthenticationLayout from "@/components/Layout/AuthenticationLayout";

import PatientForm from "@/components/Registration/PatientForm";

const Register = () => (
  <AuthenticationLayout>
    <PatientForm />
  </AuthenticationLayout>
);

export default Register;
