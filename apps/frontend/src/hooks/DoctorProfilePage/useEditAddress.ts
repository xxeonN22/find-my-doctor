import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import { AddressSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";
import { AddressWithId } from "@/models/CommonModels/common";
import { useDoctorServicePutAddresses } from "@/api/generated/queries/queries";

export type EditAddressProps = {
  setIsEditing: (value: boolean) => void;
  editingAddress: AddressWithId | null;
};

const useEditAddress = ({ setIsEditing, editingAddress }: EditAddressProps) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  type FormData = z.infer<typeof AddressSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(AddressSchema),
    defaultValues: {
      street: editingAddress?.street || "",
      city: editingAddress?.city || "",
      state: editingAddress?.state || "",
      zip: editingAddress?.zip || "",
    },
  });

  const { mutate: updateAddress, isPending } = useDoctorServicePutAddresses({
    onSuccess: () => {
      toast({ description: "Adresa bola úspešne upravená" });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetAddresses"],
      });
      setIsEditing(false);
    },
    onError: () => {
      toast({ description: "Niečo sa pokazilo. Adresa nebola upravená. Skúste to znovu neskôr" });
    },
  });

  const onSubmit = async (data: FormData) => {
    if (!editingAddress) return;

    const serverData = [
      {
        id: editingAddress.id,
        state: data.state,
        city: data.city,
        street: data.street,
        zip: data.zip,
        isMain: editingAddress.isMain,
      },
    ];

    updateAddress({ requestBody: serverData });
  };

  return { onSubmit, form, isPending };
};

export default useEditAddress;
