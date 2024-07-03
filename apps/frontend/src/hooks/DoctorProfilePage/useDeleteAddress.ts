import { useQueryClient } from "@tanstack/react-query";
import { AddressWithId } from "@/models/CommonModels/common";
import { useToast } from "@/components/ui/use-toast";
import { useDoctorServiceDeleteAddressesById } from "@/api/generated/queries";

export type DeleteAddressProps = {
  setIsDeleting: (value: boolean) => void;
  deletingAddress: AddressWithId | null;
};

const useDeleteAddress = ({ setIsDeleting, deletingAddress }: DeleteAddressProps) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { mutate: deleteAddress, isPending } = useDoctorServiceDeleteAddressesById({
    onSuccess: () => {
      toast({ description: "Adresa bola úspešne odstránená" });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetAddresses"],
      });
      setIsDeleting(false);
    },
    onError: () => {
      toast({ description: "Niečo sa pokazilo. Adresa nebola odstránená" });
    },
  });

  const handleDeleteAddress = async () => {
    if (!deletingAddress) return;
    deleteAddress({ id: deletingAddress.id });
  };

  return { handleDeleteAddress, isPending };
};

export default useDeleteAddress;
