import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection";

const ProfilePhotoSchema = z.object({
  profilePhoto: z.any().refine((file) => file instanceof FileList && file.length > 0, {
    message: "Profilová fotka je povinná",
  }),
});

const ProfilePhoto = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof ProfilePhotoSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(ProfilePhotoSchema),
    defaultValues: {
      profilePhoto: null,
    },
  });

  function onSubmit(data: FormData) {
    // setFetchTrigger(prev => !prev);
    const file = data.profilePhoto[0];
    const formData = new FormData();
    formData.append("profilePhoto", file);

    // eslint-disable-next-line no-console
    console.log(file);
    toast({
      description: "Profilová fotka bola úspešne zmenená",
    });
  }

  return (
    <ExpandableSection
      type="single"
      value="Profilová fotka"
      triggerValue="Profilová fotka"
      className="mb-5 flex flex-col"
    >
      {/* {profilePhotoUrl && (
        <div className="mb-5">
          <img src={profilePhotoUrl} alt="Profile Photo" className="w-32 h-32 rounded-full mx-auto" />
        </div>
      )} */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
          <FormField
            control={form.control}
            name="profilePhoto"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Profilová fotka</FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    placeholder="Vyberte fotku"
                    onChange={(e) => field.onChange(e.target.files)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full mt-5">
            Zmeniť profilovú fotku
          </Button>
        </form>
      </Form>
    </ExpandableSection>
  );
};

export default ProfilePhoto;
