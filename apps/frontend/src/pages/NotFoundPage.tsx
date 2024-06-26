import React from "react";
import { NavLink } from "react-router-dom";
import MainContainer from "@/components/Layout/MainContainer";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => (
  <MainContainer className="flex flex-col h-[calc(100dvh-8rem)] md:h-screen justify-center items-center gap-10">
    <p className="text-center">
      Pravdepodobne nastala chyba. Na tejto stránke by ste sa nemali ocitnúť. Prosím, kliknite na tlačidlo nižšie,
      pomocou ktorého sa dostanete späť na úvodnú stránku aplikácie.
    </p>
    <NavLink to="/">
      <Button>Späť na domovskú stránku</Button>
    </NavLink>
  </MainContainer>
);

export default NotFoundPage;
