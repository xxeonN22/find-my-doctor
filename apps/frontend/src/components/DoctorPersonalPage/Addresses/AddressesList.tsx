import React from "react";
import { Cross2Icon, Pencil1Icon } from "@radix-ui/react-icons";
import { Address } from "@/models/PersonalPage/AddressesType.ts";
import EditAddressModal from "@/components/DoctorPersonalPage/Addresses/EditAddressModal.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import DeleteAddressModal from "@/components/DoctorPersonalPage/Addresses/DeleteAddressModal.tsx";
import { doctorAddresses } from "@/mockData/DoctorPersonalPage/doctorAddresses.ts";

const AddressesList = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editingAddress, setEditingAddress] = React.useState<Address | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [deletingAddress, setDeletingAddress] = React.useState<Address | null>(null);

  return (
    <section className="sm:grid sm:grid-cols-2 gap-5 w-full mt-5">
      {doctorAddresses.map((address) => (
        <CardContainer key={address.id} className="flex w-full mb-5 rounded-md p-2 sm:p-3 shadow-md">
          <div className="w-full">
            <h3 className="text-base">
              <span className="font-medium">Adresa:</span> {address.street}
            </h3>
            <h3 className="text-base">
              <span className="font-medium">Mesto:</span> {address.city}
            </h3>
            <h3 className="text-base">
              <span className="font-medium">Stat:</span> {address.state}
            </h3>
            <h3 className="text-base">
              <span className="font-medium">PSC:</span> {address.zip}
            </h3>
            {address?.info && <p className="text-sm mt-3 text-muted-foreground">{address.info}</p>}
          </div>
          <div className="flex flex-col h-full justify-between">
            <Pencil1Icon
              onClick={() => {
                setIsEditing(true);
                setEditingAddress(address);
              }}
              className="self-center ml-auto w-5 h-5 cursor-pointer hover:scale-110"
            />
            <Cross2Icon
              onClick={() => {
                setIsDeleting(true);
                setDeletingAddress(address);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110 text-destructive"
            />
          </div>
        </CardContainer>
      ))}
      {isEditing && <EditAddressModal setIsEditing={setIsEditing} editingAddress={editingAddress} />}
      {isDeleting && <DeleteAddressModal setIsDeleting={setIsDeleting} deletingAddress={deletingAddress} />}
    </section>
  );
};

export default AddressesList;
