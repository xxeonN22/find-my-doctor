import React, { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CaretLeftIcon } from "@radix-ui/react-icons";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import DataInputField from "@/components/DataInputField/DataInputField";
import SelectInputField from "@/components/SelectInputField/SelectInputField";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import { useToast } from "@/components/ui/use-toast";
import { doctorSpecializations } from "@/mockData/PatHomePage/docFilterData";
import { AuthService } from "@/api/generated/requests/services.gen";
import { PostDoctorRegisterData } from "@/api/generated/requests/types.gen";
import { RegisterDoctorSchema } from "@/validationSchemas/Register/RegistrationDoctorSchema";

interface DoctorFormProps {
  setSelectedRole: Dispatch<SetStateAction<boolean>>;
}

const DoctorForm = ({ setSelectedRole }: DoctorFormProps) => {
  const navigate = useNavigate();
  type FormData = z.infer<typeof RegisterDoctorSchema>;
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(RegisterDoctorSchema),
    defaultValues: {
      degreeBefore: "",
      degreeAfter: "",
      name: "",
      surname: "",
      email: "",
      contact: "",
      state: "",
      city: "",
      street: "",
      zip: "",
      focus: "",
      username: "",
      password: "",
      passwordConfirm: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const sendingObject: PostDoctorRegisterData["requestBody"] = {
        doctor: {
          degreeBefore: data.degreeBefore,
          degreeAfter: data.degreeAfter,
          focus: data.focus,
        },
        login: {
          username: data.username,
          password: data.password,
        },
        user: {
          name: data.name,
          surname: data.surname,
        },
        address: {
          state: data.state,
          city: data.city,
          street: data.street,
          zip: data.zip,
          isMain: true,
        },
        contacts: [
          {
            kind: "PHONE",
            contact: data.contact,
          },
          {
            kind: "EMAIL",
            contact: data.email,
          },
        ],
      };

      await AuthService.postDoctorRegister({ requestBody: sendingObject });
      toast({
        description: "Registrácia prebehla úspešne",
      });
      navigate("/login");
    } catch (error) {
      toast({
        description: "Došlo k chybe pri registrácii. Skúste to znova.",
      });
    }
  };

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia Lekára</h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 sm:grid sm:grid-cols-2 w-full mt-10"
        >
          <DataInputField form={form} name="degreeBefore" label="Titul pred menom" placeholder="MUDr. ..." />
          <DataInputField form={form} name="name" label="Meno" placeholder="Adam..." />
          <DataInputField form={form} name="surname" label="Priezvisko" placeholder="Maly..." />
          <DataInputField form={form} name="degreeAfter" label="Titul za menom" placeholder="PHDr. ..." />
          <DataInputField form={form} name="contact" label="Telefónne číslo" placeholder="+421099099099. ..." />
          <DataInputField form={form} name="email" label="Email" placeholder="skuska@gmail.com..." />
          <DataInputField form={form} name="city" label="Mesto" placeholder="Presov..." />
          <DataInputField form={form} name="street" label="Adresa" placeholder="Hlavna 45..." />
          <DataInputField form={form} name="zip" label="PSČ" placeholder="546 00..." />
          <DataInputField form={form} name="state" label="Štát" placeholder="Slovensko..." />
          <SelectInputField
            form={form}
            name="focus"
            className="w-full"
            label="Špecializácia"
            placeholder="Vyberte špecializáciu"
            options={doctorSpecializations}
          />
          <DataInputField form={form} name="username" label="Prihlasovacie meno" placeholder="Prihlasovacie meno..." />
          <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
          <PasswordInput<FormData>
            form={form}
            name="passwordConfirm"
            label="Zopakujte heslo"
            placeholder="Zopakujte heslo..."
          />
          <div className="col-span-2 flex justify-between mt-5">
            <Button
              onClick={(e) => {
                e.preventDefault();
                setSelectedRole(false);
              }}
            >
              <CaretLeftIcon />
              Späť na výber
            </Button>
            <Button type="submit">Dokončiť registráciu</Button>
          </div>
        </form>
      </Form>
    </Card>
  );
};

export default DoctorForm;
