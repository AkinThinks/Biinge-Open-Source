"use client";
import {
  Box,
  Button,
  Center,
  Divider,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Link,
  Spinner,
  Text,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import { ISignInPayload } from "@/services/auth/types";
import { signInSchema } from "@/utils/schema/auth";
import { useSignInUser } from "@/services/auth";
import { USER_EMAIL_KEY } from "@/constants";
import AuthContent from "../ui/AuthContent";
import { AuthButton } from "../ui/AuthButton";
import NextLink from "next/link";
import { useRegisterContext } from "../partials/RegisterContext";

interface Props {}

const signupText = {
  header: "Create a Free Account",
  subheader: "One-time verification via email would be required for sign up.",
  button: "Get Started",
};

const loginText = {
  header: "Sign in to MyBiiNGE",
  subheader: "Welcome back! Please sign in to continue",
  button: "Sign In",
};

const EmailStep = ({}: Props) => {
  const { updateData, handleNextStep, data } = useRegisterContext();
  const {
    formState: { errors, isValid },
    register,
    handleSubmit,
    getValues,
    setValue,
  } = useForm<ISignInPayload>({
    resolver: signInSchema,
  });

  const toast = useToast();

  const onSuccess = () => {
    localStorage.setItem(
      USER_EMAIL_KEY,
      JSON.stringify({ email: getValues("email") })
    );
    toast({
      title: "Email sent",
      description: `Email has been sent to ${getValues("email")}`,
      status: "success",
      duration: 9000,
      isClosable: true,
    });
    updateData({ email: getValues("email"), step: 1 });
    handleNextStep();
  };

  const onError = () => {
    toast({
      title: "Email sent",
      description: `Signup failed`,
      status: "error",
      duration: 9000,
      isClosable: true,
    });
  };

  const { mutate, isLoading } = useSignInUser(onSuccess, onError);

  const submit = (data: ISignInPayload) => {
    mutate(data);
  };

  useEffect(() => {
    const email = localStorage.getItem(USER_EMAIL_KEY);
    let parsed: any = {};
    if (email) {
      parsed = JSON.parse(email);
    }
    if (parsed.email) {
      setValue("email", parsed.email);
    }
  }, []);

  return (
    <AuthContent
      header={data.type === "signup" ? signupText.header : loginText.header}
      subheader={
        data.type === "signup" ? signupText.subheader : loginText.subheader
      }
    >
      <form onSubmit={handleSubmit(submit)}>
        <Box className="space-y-5" px={2}>
          <FormControl my={10}>
            <FormLabel color={"brand.primary"}>Email Address</FormLabel>
            <Input
              type="email"
              placeholder="user@email.com"
              {...register("email", {
                required: "Email is required",
              })}
            />
            <Text fontSize={"x-small"} color={"#656565"}>
              {errors.email && errors.email.message}
            </Text>
          </FormControl>
          <AuthButton
            type="submit"
            w={"full"}
            rightIcon={
              isLoading ? (
                <Spinner color="brand.primary" />
              ) : (
                <FaArrowRightLong />
              )
            }
            isDisabled={isLoading}
            _disabled={{ opacity: 0.5 }}
            _hover={{ color: "brand.primary", bg: "brand.input" }}
          >
            {data.type === "signup" ? signupText.button : loginText.button}
          </AuthButton>
          {data.type === "signin" && (
            <Text
              color={"brand.primary"}
              textAlign={"center"}
              fontWeight={"semibold"}
            >
              Forgot Password
            </Text>
          )}
          <Text textAlign={"center"} color={"#656565"} fontSize={"large"}>
            By proceeding, you agree to our{" "}
            <Link
              href={"#"}
              as={NextLink}
              color={"brand.primary"}
              fontWeight={"semibold"}
            >
              Terms
            </Link>{" "}
            of Service and{" "}
            <Link
              href={"#"}
              as={NextLink}
              color={"brand.primary"}
              fontWeight={"semibold"}
            >
              Privacy Policy
            </Link>
            ?
          </Text>
          <Divider w={"full"} />
          {data.type === "signup" ? (
            <Text
              fontSize={["medium", "large"]}
              color={"#656565"}
              align={"center"}
            >
              Already have an account?{" "}
              <Link
                as={NextLink}
                href={"/signin"}
                color={"brand.primary"}
                fontWeight={"semibold"}
              >
                Sign In
              </Link>
            </Text>
          ) : (
            <Text
              fontSize={["medium", "large"]}
              color={"#656565"}
              align={"center"}
            >
              Don&apos;t have an account?{" "}
              <Link
                as={NextLink}
                href={"/signup"}
                color={"brand.primary"}
                fontWeight={"semibold"}
              >
                Sign up
              </Link>
            </Text>
          )}
        </Box>
      </form>
    </AuthContent>
  );
};

export default EmailStep;
