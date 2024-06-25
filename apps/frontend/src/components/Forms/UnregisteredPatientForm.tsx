import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2).max(50),
  surename: z.string().min(5).max(256),
  email: z.string().min(5).max(256),
  contact: z.string().min(5).max(256),
});

interface UnregisteredPatientFormProps {
  closeModal: () => void;
}

function UnregisteredPatientForm({ closeModal }: UnregisteredPatientFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      surename: "",
      email: "",
      contact: "",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  return (
    <div className="flex flex-col items-center">
      <Form {...form}>
        <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 mb-5 content-center">
          <FormField
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Meno</FormLabel>
                <FormControl>
                  <Input className={inputStyleClass} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="surename"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Priezvisko</FormLabel>
                <FormControl>
                  <Input className={inputStyleClass} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input className={inputStyleClass} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="contact"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kontakt</FormLabel>
                <FormControl>
                  <Input className={inputStyleClass} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button
          onClick={() => {
            // submit magic
            closeModal();
          }}
        >
          Potvrdiť rezerváciu
        </Button>
      </Form>
    </div>
  );
}

export default UnregisteredPatientForm;
