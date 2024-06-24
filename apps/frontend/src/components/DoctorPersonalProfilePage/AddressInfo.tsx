import React from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import { Button } from "@/components/ui/button";

const AddressInfo = () => (
  <div>
    <CardContainer className="p-10">
      <p>sem pridu adresy</p>
    </CardContainer>
    <div className="flex justify-center mt-10">
      <Button>Pridať adresu</Button>
    </div>
  </div>
);

export default AddressInfo;
