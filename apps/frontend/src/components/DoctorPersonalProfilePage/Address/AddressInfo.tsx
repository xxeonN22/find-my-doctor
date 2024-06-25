import React, { useEffect, useState } from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import { Button } from "@/components/ui/button";
import AddressInfoForm from "@/components/Forms/AddressInfoForm";
import Modal from "@/components/Modal/Modal";
import AddressCard from "./AddressCard";
import Paging from "@/components/Paging/Paging";

const getItemsPerPage = () => {
  if (window.innerWidth >= 640) {
    return 5;
  }
  return 2;
};

const AddressInfo = () => {
  const [addressOpen, setAddressOpen] = useState(false);
  const [editAddress, setEditAddress] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const fakeAddresses = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  const paginatedAddresses = fakeAddresses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div>
      <CardContainer className="flex flex-col items-center gap-10 p-10">
        <Modal open={addressOpen} onOpenChange={() => setAddressOpen(false)}>
          <AddressInfoForm
            editAddress={editAddress}
            aboveFormChildren={
              <h1 className="mb-5 text-gray-400">
                {editAddress === null ? "Zadajte údaje novej adresy" : "Upravte údaje adresy"}
              </h1>
            }
            underFormChildren={
              <div className="mt-5">
                <Button>Potvrdiť adresu</Button>
              </div>
            }
          />
        </Modal>
        <div className="flex flex-wrap gap-10">
          {paginatedAddresses.map((address) => (
            <AddressCard
              addressId={address}
              setAddressOpen={setAddressOpen}
              setEditAddress={setEditAddress}
              key={address}
              address={address}
            />
          ))}
          <Paging
            className=""
            totalItems={fakeAddresses.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </div>
        <div>
          <Button onClick={() => setAddressOpen(true)}>Pridať adresu</Button>
        </div>
      </CardContainer>
    </div>
  );
};

export default AddressInfo;
