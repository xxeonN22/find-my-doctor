import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection";
import { CdnService } from "@/api/generated/requests/services.gen";
import { useUser } from "@/context/UserContext";

const ProfilePhotoSchema = z.object({
  profilePhoto: z.any().refine((file) => file instanceof FileList && file.length > 0, {
    message: "Profilová fotka je povinná",
  }),
});

const ProfilePhoto = () => {
  const { userId } = useUser();
  const { toast } = useToast();
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(null);

  type FormData = z.infer<typeof ProfilePhotoSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(ProfilePhotoSchema),
    defaultValues: {
      profilePhoto: null,
    },
  });

  useEffect(() => {
    const fetchProfilePhoto = async () => {
      try {
        const response = await CdnService.getUserByUserIdProfilePicture({ userId });
        setProfilePhotoUrl(response);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Nepodarilo sa ziskat fotku z databazy", error);
      }
    };

    fetchProfilePhoto();
  }, [userId]);

  const onSubmit = async (data: FormData) => {
    const file = data.profilePhoto[0];
    // eslint-disable-next-line no-console
    console.log(file);

    try {
      await CdnService.postUserByUserIdProfilePicture({
        userId,
        file,
      });
      toast({
        description: "Profilová fotka bola úspešne zmenená",
      });
      const response = await CdnService.getUserByUserIdProfilePicture({ userId });
      setProfilePhotoUrl(response);
    } catch (error) {
      toast({
        description: "Nepodarilo sa ulozit profilovu fotku",
        variant: "destructive",
      });
    }
  };

  return (
    <ExpandableSection
      type="single"
      value="Profilová fotka"
      triggerValue="Profilová fotka"
      className="mb-5 flex flex-col"
    >
      {profilePhotoUrl && (
        <div className="mb-5">
          <img src={profilePhotoUrl} alt="Doctor" className="w-32 h-32 rounded-full mx-auto" />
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
          <Button type="submit" className="w-full mt-5">
            Zmeniť profilovú fotku
          </Button>
        </form>
      </Form>
    </ExpandableSection>
  );
};

export default ProfilePhoto;
