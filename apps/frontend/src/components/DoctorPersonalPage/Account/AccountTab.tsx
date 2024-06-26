import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AccountSchema } from "@/validationSchemas/DoctorPersonalPage/Account";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import CardContainer from "@/components/CardContainer/CardContainer";
import DeleteAccount from "@/components/DoctorPersonalPage/Account/DeleteAccount";
import DataInputField from "@/components/DataInputField/DataInputField";
import { useToast } from "@/components/ui/use-toast";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import ProfilePhoto from "@/components/DoctorPersonalPage/Account/ProfilePhoto";
import { DoctorService } from "@/api/generated/requests/services.gen";
import { GetDoctorResponse, PutDoctorData } from "@/api/generated/requests/types.gen";

const AccountTab = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof AccountSchema>;
  const form = useForm<FormData>({
    resolver: zodResolver(AccountSchema),
    defaultValues: {
      degreeBefore: "",
      name: "",
      surname: "",
      degreeAfter: "",
      focus: "",
      password: "",
    },
  });

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const doctorData: GetDoctorResponse = await DoctorService.getDoctor();
        form.reset({
          degreeBefore: doctorData.degreeBefore,
          name: doctorData.user.name || "",
          surname: doctorData.user.surname || "",
          degreeAfter: doctorData.degreeAfter,
          focus: doctorData.focus,
          password: "",
        });
      } catch (error) {
        toast({
          description: "Nepodarilo sa načítať osobné údaje.",
          variant: "destructive",
        });
      }
    };

    fetchDoctorData();
  }, [form, toast]);

  const onSubmit = async (data: FormData) => {
    const serverData: PutDoctorData["requestBody"] = {
      doctor: {
        degreeBefore: data.degreeBefore,
        degreeAfter: data.degreeAfter,
        focus: data.focus,
      },
      user: {
        name: data.name,
        surname: data.surname,
      },
      login: {
        password: data.password,
      },
    };

    try {
      await DoctorService.putDoctor({ requestBody: serverData });
      toast({
        description: "Osobné údaje boli úspešne upravené",
      });
    } catch (error) {
      toast({
        description: "Došlo k chybe pri aktualizácii údajov.",
        variant: "destructive",
      });
    }
  };

  return (
    <CardContainer className="p-4 mt-5">
      <ProfilePhoto />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 sm:grid sm:grid-cols-2">
          <DataInputField form={form} name="degreeBefore" label="Titul pred menom" placeholder="MUDr. ..." />
          <DataInputField form={form} name="name" label="Meno" placeholder="Samuel..." />
          <DataInputField form={form} name="surname" label="Priezvisko" placeholder="Maly..." />
          <DataInputField form={form} name="degreeAfter" label="Titul za menom" placeholder="PHDr. ..." />
          <DataInputField form={form} name="focus" label="Špecializácia" placeholder="Kardiolog. ..." />
          <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
          <Button type="submit" className="col-span-2 mt-10">
            Upraviť údaje
          </Button>
        </form>
      </Form>
      <DeleteAccount />
    </CardContainer>
  );
};

export default AccountTab;
