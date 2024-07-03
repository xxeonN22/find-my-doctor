import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProfilePhotoSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/providers/auth-provider";
import {
  useCdnServiceGetUserByUserIdProfilePicture,
  useCdnServicePostUserByUserIdProfilePicture,
} from "@/api/generated/queries";

const useProfilePicture = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const userId = user?.userId || 0;
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(null);

  const {
    data: profilePhotoData,
    refetch: refetchProfilePhotoUrl,
    isError: profilePhotoError,
  } = useCdnServiceGetUserByUserIdProfilePicture({ userId }, ["cdnServiceGetUserByUserIdProfilePicture", userId], {
    enabled: true,
  });

  useEffect(() => {
    if (profilePhotoData) {
      setProfilePhotoUrl(profilePhotoData);
    }
    if (profilePhotoError) {
      toast({
        description: "Nepodarilo sa načítať URL profilovej fotky. Skúste to prosím znova.",
      });
    }
  }, [profilePhotoData, profilePhotoError, toast]);

  type FormData = z.infer<typeof ProfilePhotoSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(ProfilePhotoSchema),
    defaultValues: {
      profilePhoto: null,
    },
  });

  const { mutate: uploadProfilePicture, isPending } = useCdnServicePostUserByUserIdProfilePicture({
    onSuccess: () => {
      toast({
        description: "Profilová fotka bola úspešne nahraná.",
      });
      refetchProfilePhotoUrl();
    },
    onError: () => {
      toast({
        description: "Nahranie profilovej fotky zlyhalo. Skúste to prosím znova.",
      });
    },
  });

  const onSubmit = async (data: FormData) => {
    const file = data.profilePhoto[0];
    uploadProfilePicture({ file, userId });
  };

  return { profilePhotoUrl, form, onSubmit, isPending };
};

export default useProfilePicture;
