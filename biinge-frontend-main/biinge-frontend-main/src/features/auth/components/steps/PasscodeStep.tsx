"use client";
import routes from "@/constants/routes";
import { useAuthenticateUser } from "@/services/auth";
import { IPinInput } from "@/services/auth/types";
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
  HStack,
  Input,
  PinInput,
  PinInputField,
  Spinner,
  Text,
  Tooltip,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineInfo } from "react-icons/md";
import AuthContent from "../ui/AuthContent";
import { useRegisterContext } from "../partials/RegisterContext";
import { AuthButton } from "../ui/AuthButton";
import VerifyLoader from "../ui/Verify";
import { CustomToolTip } from "../ui/CustomTooltip";

const signupText = {
  header: "Create a Free Account",
};

const loginText = {
  header: "Sign in to MyBiiNGE",
};

interface Props {}

const PasscodeStep = ({}: Props) => {
  const { data, handleNextStep, updateData, clearData } = useRegisterContext();
  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm<IPinInput>();

  const toast = useToast();

  const router = useRouter();

  const searchParams = useSearchParams();

  const passcode = searchParams.get("passcode");

  const onSuccess = () => {
    toast({
      title: "Email verified",
      description: `Your email ${data.email} has been verified`,
      status: "success",
      duration: 9000,
      isClosable: true,
    });
    updateData({ step: 1 });
    if (data.type === "signup") {
      handleNextStep();
    } else if (data.type === "signin") {
      router.push(routes.dashboard);
    }
  };
  const onError = () =>
    toast({
      title: "Email verification",
      description: `Email verification failed, please try again.`,
      status: "error",
      duration: 9000,
      isClosable: true,
    });

  const { mutate, isLoading } = useAuthenticateUser(onSuccess, onError);

  const submit = (formData: IPinInput) => {
    const { pin1, pin2, pin3, pin4 } = formData;
    const passcode = `${pin1}${pin2}${pin3}${pin4}`;

    mutate({ passcode, email: data.email });
  };

  if (passcode) {
    return <VerifyLoader isLoading={isLoading} />;
  }

  return (
    <AuthContent
      header={data.type === "signup" ? signupText.header : loginText.header}
      subheader={`A verification email was sent to ${data.email}
. Please enter the code below or click the link sent to your email.`}
    >
      <form onSubmit={handleSubmit(submit)}>
        <Box className="space-y-5" p={2}>
          <FormControl>
            <Center>
              <HStack>
                <PinInput>
                  <PinInputField
                    {...register("pin1", { required: "This is required" })}
                  />
                  <PinInputField
                    {...register("pin2", { required: "This is required" })}
                  />
                  <PinInputField
                    {...register("pin3", { required: "This is required" })}
                  />
                  <PinInputField
                    {...register("pin4", { required: "This is required" })}
                  />
                </PinInput>
              </HStack>
            </Center>
            <Center>
              <FormHelperText
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                className="relative"
                color={"#656565"}
                fontSize={["small", "medium"]}
                mt={5}
              >
                Didn&apos;t receive the code?{" "}
                <CustomToolTip label="Please make sure to check your spam folder">
                  <MdOutlineInfo className="inline" size={20} color="#656565" />
                </CustomToolTip>
              </FormHelperText>
            </Center>
          </FormControl>
          <AuthButton
            w={"full"}
            type="submit"
            isDisabled={isLoading}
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
  );
};

export default PasscodeStep;
