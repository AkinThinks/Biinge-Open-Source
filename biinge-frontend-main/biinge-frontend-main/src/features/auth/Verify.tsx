"use client";
import { useAuthenticateUser } from "@/services/auth";
import { Box, Stack, useToast } from "@chakra-ui/react";
import { useSearchParams, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useRegisterContext } from "./components/partials/RegisterContext";
import routes from "@/constants/routes";
import Image from "next/image";
import logo from "@assets/images/biinge-logo.svg";
import VerifyLoader from "./components/ui/Verify";

const Verify = () => {
  const router = useRouter();

  const { data, handleSetIndex } = useRegisterContext();

  const searchParams = useSearchParams();

  const passcode = searchParams.get("passcode");
  const email = searchParams.get("email");
  const type = searchParams.get("type");

  console.log({ passcode, email, type });

  const toast = useToast();

  const onSuccess = () => {
    toast({
      title: "Email verified",
      description: `Your email ${email} has been verified`,
      status: "success",
      duration: 9000,
      isClosable: true,
    });
    if (type === "signup") {
      handleSetIndex(2);
      router.push(routes.signup);
    } else if (type === "signin") {
      router.push(routes.dashboard);
    }
  };
  const onError = () =>
    toast({
      title: "Email verification",
      // description: `Email verification failed for ${data.email}`,
      description: `Could not verify your email`,
      status: "error",
      duration: 9000,
      isClosable: true,
    });

  const { mutate, isLoading } = useAuthenticateUser(onSuccess, onError);

  useEffect(() => {
    if (passcode && email && type && !isLoading && passcode.length === 4) {
      mutate({ email, passcode });
    }
  }, []);

  return (
    <Box
      w={"full"}
      h={"100vh"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      position={"absolute"}
      px={3}
    >
      <Stack
        justifyContent={"center"}
        alignItems={"center"}
        shadow={"md"}
        w={["full", "50%"]}
        h={"50%"}
        borderRadius={"xl"}
      >
        <Image src={logo} alt="Logo" width={300} />
        <VerifyLoader isLoading={isLoading} />
        {!isLoading && <p>Not verifying...</p>}
      </Stack>
    </Box>
  );
};

export default Verify;
