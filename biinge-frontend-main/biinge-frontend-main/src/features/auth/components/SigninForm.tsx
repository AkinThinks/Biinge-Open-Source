"use client";
import { USER_EMAIL_KEY } from "@/constants";
import { useSignInUser } from "@/services/auth";
import { ISignInPayload } from "@/services/auth/types";
import { signInSchema } from "@/utils/schema/auth";
import {
  Box,
  Button,
  Center,
  Divider,
  FormControl,
  FormLabel,
  Input,
  Spinner,
  Text,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import { useForm } from "react-hook-form";
import { FaArrowRightLong } from "react-icons/fa6";

interface Props {
  setPasscodeSent: () => void;
}

const SigninForm = ({ setPasscodeSent }: Props) => {
  const {
    formState: { errors },
    register,
    handleSubmit,
    getValues,
  } = useForm<ISignInPayload>({ resolver: signInSchema });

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
    setPasscodeSent();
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

  return (
    <VStack p={5} maxW={"md"}>
      <Text fontSize="3xl">B MYBiiNGE</Text>
      <form onSubmit={handleSubmit(submit)}>
        <Box
          className="space-y-5"
          shadow={"sm"}
          border={"1px"}
          borderColor={"gray.200"}
          borderRadius={"lg"}
          p={5}
        >
          <Center>
            <Text>Sign in to MYBiiNGE</Text>
          </Center>
          <Center>
            <Text>Welcome back! Please sign in to continue</Text>
          </Center>
          <FormControl>
            <FormLabel>Email address</FormLabel>
            <Input
              type="email"
              placeholder="user@email.com"
              {...register("email", {
                required: "Email is required",
              })}
            />
            <Text fontSize={"x-small"}>
              {errors.email && errors.email.message}
            </Text>
          </FormControl>
          <Button
            w={"full"}
            colorScheme="blue"
            rightIcon={isLoading ? <Spinner /> : <FaArrowRightLong />}
            disabled={isLoading}
            type="submit"
          >
            Sign In
          </Button>
          <Center>
            <Text>Forgot password?</Text>
          </Center>
          <Center>
            <Text>
              By proceeding, you agree to our Terms of Service and Privacy
              Policy?
            </Text>
          </Center>
          <Divider w={"full"} />
          <Center>
            <Text>Don&apos;t have an account? Sign Up</Text>
          </Center>
        </Box>
      </form>
    </VStack>
  );
};

export default SigninForm;
