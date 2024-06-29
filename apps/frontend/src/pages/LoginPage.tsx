import React from "react";
import { Link } from "react-router-dom";
import { useLogin } from "@/hooks/Auth/useLogin";
import AuthenticationLayout from "@/components/Layout/AuthenticationLayout";
import CardContainer from "@/components/CardContainer/CardContainer";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import InputPasswordField from "@/components/Input/InputPasswordField";
import InputField from "@/components/Input/InputField";

const LoginPage: React.FC = () => {
  const { form, onSubmit } = useLogin();

  return (
    <AuthenticationLayout>
      <CardContainer className="w-full flex flex-col p-4">
        <h2 className="font-medium text-xl text-center">Prihlásenie použivateľa</h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 mt-5">
            <div className="flex flex-col gap-5">
              <InputField form={form} name="username" label="Prihlasovacie meno" placeholder="Samuel..." />
              <InputPasswordField form={form} name="password" label="Heslo" placeholder="Heslo..." />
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
