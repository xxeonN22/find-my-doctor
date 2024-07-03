import React from "react";
import { Pencil1Icon, Cross2Icon } from "@radix-ui/react-icons";
import EditContactModal from "@/components/DoctorProfilePage/ContactTab/EditContactModal.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import DeleteContactModal from "@/components/DoctorProfilePage/ContactTab/DeleteContactModal.tsx";
import { Badge } from "@/components/ui/badge";
import { ContactWithId } from "@/models/CommonModels/common";
import { useDoctorServiceGetContacts } from "@/api/generated/queries/queries";

const ContactsList: React.FC = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [editingContact, setEditingContact] = React.useState<ContactWithId | null>(null);
  const [deletingContact, setDeletingContact] = React.useState<ContactWithId | null>(null);

  const { data: contactsData, isLoading, isError } = useDoctorServiceGetContacts();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !contactsData) {
    return <div>Error loading contacts</div>;
  }

  return (
    <section className="sm:grid sm:grid-cols-2 gap-5 w-full mt-5">
      {contactsData.contacts.map((contact: ContactWithId) => (
        <CardContainer key={contact.id} className="flex w-full mb-5 rounded-md p-2 sm:p-3 shadow-md">
          <div className="w-full flex flex-col gap-3">
            <Badge className="w-fit">{contact.kind === "PHONE" ? "Telefonne číslo" : "Email"}</Badge>
            <h3 className="text-base">{contact.contact}</h3>
            {contact.description !== "" && <p className="text-sm">{contact.description}</p>}
          </div>
          <div className="flex flex-col justify-between">
            <Pencil1Icon
              onClick={() => {
                setIsEditing(true);
                setEditingContact(contact);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110"
            />
            <Cross2Icon
              onClick={() => {
                setIsDeleting(true);
                setDeletingContact(contact);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110 text-destructive"
            />
          </div>
        </CardContainer>
      ))}
      {isEditing && <EditContactModal setIsEditing={setIsEditing} editingContact={editingContact} />}
      {isDeleting && <DeleteContactModal setIsDeleting={setIsDeleting} deletingContact={deletingContact} />}
    </section>
  );
};

export default ContactsList;
