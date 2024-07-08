import React from "react";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import useDoctorContacts from "@/hooks/DoctorPublicProfilePage/useDoctorContacts";

const DoctorContacts: React.FC = () => {
  const { contacts, addresses, contactsError, contactsLoading, addressesError, addressesLoading } = useDoctorContacts();

  if (contactsLoading || addressesLoading) {
    return <p>Loading...</p>;
  }

  if (contactsError || addressesError) {
    return <p>Error loading doctor contacts or addresses.</p>;
  }

  return (
    <ExpandableSection type="single" value="contacts" triggerValue="Kontakt" className="w-full">
      <section className="flex flex-col gap-2">
        {addresses.length > 0 && <Badge className="mr-auto mt-3">Adresy</Badge>}
        {addresses.map((address) => (
          <CardContainer key={address.street} className="p-2 grid grid-cols-2">
            <p>
              <span className="font-medium">Adresa:</span> {address.street}
            </p>
            <p>
              <span className="font-medium">Mesto:</span> {address.city}
            </p>
            <p>
              <span className="font-medium">Štát:</span> {address.state}
            </p>
            <p>
              <span className="font-medium">PSČ:</span> {address.zip}
            </p>
          </CardContainer>
        ))}
        <Badge className="mr-auto mt-3">Telefonne čísla</Badge>
        {contacts
          .filter((contact) => contact.kind === "PHONE")
          .map((contact) => (
            <CardContainer key={contact.contact} className="p-2 grid grid-cols-2 place-items-start">
              <p>
                <span className="font-medium">Telefonne číslo:</span> {contact.contact}
              </p>
            </CardContainer>
          ))}
        <Badge className="mr-auto mt-3">Emaily</Badge>
        {contacts
          .filter((contact) => contact.kind === "EMAIL")
          .map((contact) => (
            <CardContainer key={contact.contact} className="p-2 grid grid-cols-2 place-items-start">
              <p>
                <span className="font-medium ">Email:</span> {contact.contact}
              </p>
            </CardContainer>
          ))}
      </section>
    </ExpandableSection>
  );
};

export default DoctorContacts;
