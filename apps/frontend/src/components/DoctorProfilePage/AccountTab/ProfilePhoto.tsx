import React from "react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection";
import useProfilePicture from "@/hooks/DoctorProfilePage/useProfilePicture";

const ProfilePhoto = () => {
  const { profilePhotoUrl, form, onSubmit, isPending } = useProfilePicture();

  return (
    <ExpandableSection
      type="single"
      value="Profilová fotka"
      triggerValue="Profilová fotka"
      className="mb-5 flex flex-col"
    >
      {profilePhotoUrl && (
        <div className="mb-5">
          <img
            src={profilePhotoUrl}
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto object-cover shadow-md border border-muted-foreground"
          />
        </div>
      )}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
          <FormField
            control={form.control}
            name="profilePhoto"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Profilová fotka</FormLabel>
                <FormControl>
                  <Input type="file" placeholder="Vyberte fotku" onChange={(e) => field.onChange(e.target.files)} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full mt-5" disabled={isPending}>
            {isPending ? "Nahrávanie..." : "Zmeniť profilovú fotku"}
          </Button>
        </form>
      </Form>
    </ExpandableSection>
  );
};

export default ProfilePhoto;
