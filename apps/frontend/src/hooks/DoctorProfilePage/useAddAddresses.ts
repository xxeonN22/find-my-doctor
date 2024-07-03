import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { NewAddressSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";
import { useToast } from "@/components/ui/use-toast";
import { useDoctorServicePostAddresses } from "@/api/generated/queries/queries";

const useAddAddresses = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAddingAddress, setIsAddingAddress] = React.useState(false);

  type FormData = z.infer<typeof NewAddressSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(NewAddressSchema),
    defaultValues: {
      addresses: [{ street: "", city: "", state: "", zip: "", info: "" }],
    },
  });

  const { control } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "addresses",
  });

  const { mutate: createAddresses, isPending } = useDoctorServicePostAddresses({
    onSuccess: () => {
      toast({ description: "Nové adresy boli úspešne pridané" });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetAddresses"],
      });
      form.reset();
      setIsAddingAddress(false);
    },
    onError: () => {
      toast({ description: "Niečo sa pokazilo a nepodarilo sa pridať nové adresy. Skúste to znova." });
    },
  });

  async function onSubmit(data: FormData) {
    const requestBody = data.addresses.map((address) => ({
      state: address.state,
      city: address.city,
      street: address.street,
      zip: address.zip,
      isMain: false,
      info: address.info !== "" ? address.info : undefined,
    }));

    createAddresses({ requestBody });
  }

  const handleAddNewAddresses = () => {
    append({ street: "", state: "", zip: "", city: "", info: "" });
  };

  const handleOpenNewAddressesModal = () => {
    setIsAddingAddress(true);
  };

  return {
    isAddingAddress,
    setIsAddingAddress,
    form,
    fields,
    remove,
    isPending,
    onSubmit,
    handleAddNewAddresses,
    handleOpenNewAddressesModal,
  };
};

export default useAddAddresses;
