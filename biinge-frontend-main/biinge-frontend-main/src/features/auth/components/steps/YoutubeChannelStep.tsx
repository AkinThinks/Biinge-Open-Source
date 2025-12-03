"use client";
import {
  Box,
  Button,
  Center,
  Container,
  Divider,
  Flex,
  FormControl,
  FormHelperText,
  FormLabel,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Spinner,
  Text,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { TbSend } from "react-icons/tb";
import AvatarCard from "../ui/AvatarCard";
import { useForm } from "react-hook-form";
import {
  CreateProfilePayload,
  IYoutubeProfilePayload,
} from "@/services/auth/types";
import { useCreateProfile } from "@/services/auth";
import { useRouter } from "next/navigation";
import routes from "@/constants/routes";
import AuthContent from "../ui/AuthContent";
import { AuthButton } from "../ui/AuthButton";
import LoadingScreen from "../../../../components/ui/LoadingScreen";
import { useRegisterContext } from "../partials/RegisterContext";

const YoutubeChannelStep = () => {
  const { data, clearData } = useRegisterContext();
  const [username, setUsername] = useState(data.username);
  const [profile, setProfile] = useState<CreateProfilePayload | undefined>({
    channelName: data.channelName,
    channelDescription: data.channelDescription,
    channelId: data.channelId,
    bannerImage: data.bannerImage,
    country: data.country,
    thumbnail: data.profileImage,
    username: data.username,
  });

  const toast = useToast();
  const router = useRouter();

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<IYoutubeProfilePayload>();

  const setProfileFn = (profile: CreateProfilePayload) => setProfile(profile);

  const submit = (data: IYoutubeProfilePayload) => {
    setUsername(data.username);
  };

  const onSuccess = () => {
    toast({
      status: "success",
      title: "Profile created",
      description:
        "Welcome to Biinge. Your profile has been created successfully",
      duration: 9000,
      isClosable: true,
    });

    router.push(routes.onboard);
  };

  const { mutate, error, isError, isLoading } = useCreateProfile(onSuccess);

  useEffect(() => {
    if (isError) {
      toast({
        status: "error",
        title: "Profile creation failed",
        description: `Failed to create your profile. Please try again`,
        duration: 9000,
        isClosable: true,
      });
    }
  }, [isError]);

  const createProfile = (e: any) => {
    e.preventDefault();

    mutate(profile as CreateProfilePayload);
  };

  return (
    <>
      <AuthContent
        header="Welcome"
        subheader="Let's get started with integrating your YouTube channel.  Please provide the name of your YouTube channel to fetch it's
                  details"
      >
        <form onSubmit={handleSubmit(submit)}>
          <Box className="space-y-5" p={2}>
            <FormControl>
              <FormLabel color={"brand.primary"}>
                YouTube Channel Name
              </FormLabel>
              <InputGroup>
                <Input
                  placeholder={data.username ? data.username : "@username"}
                  {...register("username", {
                    required: "username is required",
                  })}
                />
                <InputRightElement width={"3rem"}>
                  <IconButton
                    aria-label="send"
                    icon={<TbSend />}
                    borderRadius={"full"}
                    size={"sm"}
                    type="submit"
                    bg={"brand.primary"}
                    color={"brand.input"}
                  />
                </InputRightElement>
              </InputGroup>
              {errors.username && (
                <Text fontSize={"x-small"} color={"#656565"}>
                  {errors.username.message}
                </Text>
              )}
              <FormHelperText color={"#656565"}>
                www.youtube.com/@{username}
              </FormHelperText>
              <Box my={"5"}>
                {username && (
                  <AvatarCard
                    username={`${username.replace("@", "")}`}
                    setProfileFn={setProfileFn}
                  />
                )}
              </Box>
            </FormControl>
            <AuthButton
              w={"full"}
              isDisabled={!profile?.channelName}
              onClick={createProfile}
              _disabled={{ opacity: 0.5 }}
              _hover={{ color: "brand.primary", bg: "brand.input" }}
            >
              {isLoading ? <Spinner color="brand.primary" /> : "Continue"}
            </AuthButton>
            <Divider />
            <Flex w={"full"} justifyContent={"center"} alignItems={"center"}>
              <AuthButton
                size={"sm"}
                bg={"none"}
                color={"brand.primary"}
                onClick={clearData}
              >
                Start from beginning
              </AuthButton>
            </Flex>
          </Box>
        </form>
      </AuthContent>
    </>
  );
};

export default YoutubeChannelStep;
