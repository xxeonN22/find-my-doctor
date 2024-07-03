import React from "react";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection";
import { Form } from "@/components/ui/form";
import InputPasswordField from "@/components/Input/InputPasswordField";
import useDeleteAccount from "@/hooks/DoctorProfilePage/useDeleteAccount";

const DeleteAccount = () => {
  const { form, onSubmit, handleOpenDeleteModal, isDeleting, setIsDeleting, isPending } = useDeleteAccount();

  return (
    <>
      <ExpandableSection className="mt-10" type="single" triggerValue="Odstrániť účet" value="delete-account">
        <Button className="w-full" onClick={handleOpenDeleteModal}>
          Odstrániť účet
        </Button>
      </ExpandableSection>
      <Modal open={isDeleting} onOpenChange={setIsDeleting}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2">
            <p className="text-center">
              Chcete naozaj odstrániť účet? Tento krok je <span className="font-medium underline">nevratný</span> a nedá
              sa vrátiť späť
            </p>
            <InputPasswordField form={form} name="password" label="Heslo" placeholder="Heslo..." />
            <Button type="submit" className="mt-5" disabled={isPending}>
              {isPending ? "Odstraňovanie..." : "Potvrdiť odstránenie účtu"}
            </Button>
          </form>
        </Form>
      </Modal>
    </>
  );
};

export default DeleteAccount;
