import React from "react";
import { useUser } from "@/context/UserContext";

const Greeting = () => {
  const { username } = useUser();
  return (
    <h2 className="text-lg mb-5">
      Dobrý deň, <span className="font-medium">{username}</span>
    </h2>
  );
};

export default Greeting;
