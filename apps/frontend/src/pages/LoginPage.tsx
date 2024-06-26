import React from "react";
import { Link } from "react-router-dom";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import DataInputField from "@/components/DataInputField/DataInputField";
import CardContainer from "@/components/CardContainer/CardContainer";
import AuthenticationLayout from "@/components/Layout/AuthenticationLayout";
import { useLogin } from "@/hooks/Login/useLogin";

const LoginPage = () => {
  const { form, onSubmit } = useLogin();

  return (
    <AuthenticationLayout>
      <CardContainer className="w-full flex flex-col p-4">
        <h2 className="font-medium text-xl text-center">Prihlásenie použivateľa</h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 mt-5">
            <div className="flex flex-col gap-5">
              <DataInputField
                form={form}
                name="username"
                label="Prihlasovacie meno"
                placeholder="Prihlasovacie meno..."
              />
              <PasswordInput form={form} name="password" label="Heslo" placeholder="Heslo..." />
            </div>
            <p className="text-center text-sm">
              Ešte nemáte účet?{" "}
              <Link to="/register" className="underline font-medium">
                Zaregistruje sa
              </Link>
            </p>
            <Button>Prihlásiť sa</Button>
          </form>
        </Form>
      </CardContainer>
    </AuthenticationLayout>
  );
};

export default LoginPage;
