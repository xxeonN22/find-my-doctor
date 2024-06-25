import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import CardContainer from "@/components/CardContainer/CardContainer";
import ExamCard from "./ExamCard";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  examination: z.string({ message: "Toto pole je povinné" }).min(1, "Vyšetrenie nemôže byť prázdne"),
  time: z.string({ message: "Toto pole je povinné" }).min(1, "Čas je povinný"),
  description: z.string(),
});

const Examinations = () => {
  const [serviceOpen, setServiceOpen] = useState(false);
  const [editService, setEditService] = useState<string | null>(null);
  // if editService null === new service of string is id of existing one

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      examination: "",
      time: "",
      description: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const BENewService = {
      serviceName: values.examination,
      duration: values.time,
      description: values.description,
    };
    if (editService !== null) {
      // edit existing
      setEditService(null);
    } else {
      // create new
    }
    return BENewService;
  };

  const inputStyleClass = "w-full border-gray-300";

  const mockUpAbsents = ["1", "2", "3"];
  return (
    <div>
      <CardContainer className="p-10 flex flex-col gap-5 items-center">
        {mockUpAbsents.map((data) => (
          <ExamCard
            setServiceOpen={setServiceOpen}
            setEditService={setEditService}
            examId={data}
            key={data}
            exam="Odber krvi"
            duration="10"
          />
        ))}
        <div>
          <Modal open={serviceOpen} onOpenChange={() => setServiceOpen(false)}>
            <Form {...form}>
              <form className="flex flex-col gap-5 items-center" onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                  name="examination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vyšetrenie</FormLabel>
                      <FormControl>
                        <div className="flex items-center">
                          <Input className={inputStyleClass} {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dĺžka vyšetrenia v minútach</FormLabel>
                      <FormControl>
                        <div className="flex items-center">
                          <Input type="number" className={inputStyleClass} {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Krátky popis</FormLabel>
                      <FormControl>
                        <div className="flex items-center">
                          <Input className={inputStyleClass} {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-center">
                  <Button>Potvrdiť pridanie</Button>
                </div>
              </form>
            </Form>
          </Modal>
          <Button onClick={() => setServiceOpen(true)}>Pridať vyšetrenie</Button>
        </div>
      </CardContainer>
    </div>
  );
};

export default Examinations;
