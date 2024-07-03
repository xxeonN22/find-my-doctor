import { useState } from "react";
import { useDoctorServiceGetAddresses } from "@/api/generated/queries";
import { AddressWithId } from "@/models/CommonModels/common";

const useFetchAddresses = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressWithId | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingAddress, setDeletingAddress] = useState<AddressWithId | null>(null);

  const { data: addressesData, isLoading, isError } = useDoctorServiceGetAddresses();

  return {
    isEditing,
    setIsEditing,
    editingAddress,
    setEditingAddress,
    isDeleting,
    setIsDeleting,
    deletingAddress,
    setDeletingAddress,
    addressesData,
    isLoading,
    isError,
  };
};

export default useFetchAddresses;
