import React from "react";
import { useAuth } from "@/providers/auth-provider";

const Greeting: React.FC = () => {
  const { user } = useAuth();
  return (
    <h2 className="text-lg mb-5">
      Dobrý deň,{" "}
      <span className="font-medium">
        {user?.userCredentials.firstName} {user?.userCredentials.lastName}
      </span>
    </h2>
  );
};

export default Greeting;
