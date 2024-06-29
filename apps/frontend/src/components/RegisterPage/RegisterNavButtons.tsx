import React from "react";
import { Link } from "react-router-dom";
import { CaretLeftIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button.tsx";

const RegisterNavButtons = () => (
  <div className="col-span-2 flex justify-between">
    <Link to="/register">
      <Button type="button" className="col-span-2 mt-10">
        <CaretLeftIcon />
        Späť na výber
      </Button>
    </Link>
    <Button type="submit" className="col-span-2 mt-10">
      Dokončiť registráciu
    </Button>
  </div>
);

export default RegisterNavButtons;
