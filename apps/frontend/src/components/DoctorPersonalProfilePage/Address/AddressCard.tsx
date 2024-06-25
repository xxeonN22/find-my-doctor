import React, { Dispatch, SetStateAction, useState } from "react";
import { Trash, Edit2 } from "lucide-react";
import CardContainer from "@/components/CardContainer/CardContainer";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";

interface AddressCardProps {
  address: string;
  addressId: string;
  setEditAddress: Dispatch<SetStateAction<string | null>>;
  setAddressOpen: Dispatch<SetStateAction<boolean>>;
}

const AddressCard = ({ address, addressId, setEditAddress, setAddressOpen }: AddressCardProps) => {
  const [openDelete, setOpenDelete] = useState(false);
  return (
    <CardContainer className="w-60 p-10">
      <Modal onOpenChange={() => setOpenDelete(false)} open={openDelete}>
        <p>Zmazať addresu {address}?</p>
        <Button>Zmazať adressu</Button>
      </Modal>
      <ul>
        <li>Štát: {address}</li>
        <li>Mesto: {address}</li>
        <li>Ulica: {address}</li>
        <li>Adresa: {address}</li>
        <li>Zip: {address}</li>
        <li>Hlavná adresa: {address === "1" ? "Áno" : "Nie"}</li>
      </ul>
      <div className="flex justify-between mt-5">
        <Edit2
          className="cursor-pointer"
          onClick={() => {
            setEditAddress(addressId);
            setAddressOpen(true);
          }}
        />
        <Trash className="cursor-pointer  text-primary" onClick={() => setOpenDelete(true)} />
      </div>
    </CardContainer>
  );
};

export default AddressCard;
