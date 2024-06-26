import React from "react";
import { Pencil1Icon, Cross2Icon } from "@radix-ui/react-icons";
import { Contact } from "@/models/PersonalPage/ContactsType.ts";
import EditContactModal from "@/components/DoctorPersonalPage/Contacts/EditContactModal.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import DeleteContactModal from "@/components/DoctorPersonalPage/Contacts/DeleteContactModal.tsx";
import { doctorContacts } from "@/mockData/DoctorPersonalPage/doctorContacts.ts";

const ContactsList = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [editingContact, setEditingContact] = React.useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = React.useState<Contact | null>(null);

  return (
    <section className="sm:grid sm:grid-cols-2 gap-5 w-full mt-5">
      {doctorContacts.map((contact) => (
        <CardContainer key={contact.id} className="flex w-full mb-5 rounded-md p-2 sm:p-3 shadow-md">
          <div className="w-full flex flex-col gap-3">
            <h3 className="text-sm">{contact.kind === "PHONE" ? "Telefonne číslo" : "Email"}</h3>
            <h3 className="text-base">{contact.contact}</h3>
            {contact.description !== "" && <p className="text-sm">{contact.description}</p>}
          </div>
          <div className="flex flex-col h-full justify-between">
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
