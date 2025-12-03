"use client";
import { USER_EMAIL_KEY } from "@/constants";
import routes from "@/constants/routes";
import { useAuthenticateUser } from "@/services/auth";
import { IPinInput } from "@/services/auth/types";
import {
  Box,
  Button,
  Center,
  Container,
  Divider,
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
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineInfo } from "react-icons/md";

interface Props {
  setPasscodeSent: () => void;
}

const PasscodeForm = ({ setPasscodeSent }: Props) => {
  const [email, setEmail] = useState("");
  const { register, handleSubmit } = useForm<IPinInput>();

  const toast = useToast();

  const router = useRouter();

  const onSuccess = () => {
    toast({
      title: "Email verified",
      description: `Your email ${email} has been verified`,
      status: "success",
      duration: 9000,
      isClosable: true,
    });
    router.push(routes.dashboard);
  };

  const onError = () =>
    toast({
      title: "Email verification",
      description: `Email verification failed for ${email}`,
      status: "error",
      duration: 9000,
      isClosable: true,
    });

  const { mutate, isLoading } = useAuthenticateUser(onSuccess, onError);

  const submit = (data: IPinInput) => {
    const { pin1, pin2, pin3, pin4, pin5, pin6 } = data;
    const passcode = `${pin1}${pin2}${pin3}${pin4}${pin5}${pin6}`;
    mutate({ passcode, email });
  };

  useEffect(() => {
    const email = localStorage.getItem(USER_EMAIL_KEY);
    let parsed: any = {};
    if (email) {
      parsed = JSON.parse(email);
    }
    if (parsed.email) {
      setEmail(parsed.email);
    }
  }, []);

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
            <Container>
              <Text>A verification email was sent to your email</Text>
              <Text>
                Please enter the code below or click on the link sent to your
                email
              </Text>
            </Container>
          </Center>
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
                  <PinInputField
                    {...register("pin5", { required: "This is required" })}
                  />
                  <PinInputField
                    {...register("pin6", { required: "This is required" })}
                  />
                </PinInput>
              </HStack>
            </Center>
            <Center>
              <FormHelperText>
                Didn&apos;t receive the code?{" "}
                <Tooltip
                  label="Please make sure to check your spam folder"
                  hasArrow
                  placement="top-start"
                >
                  <MdOutlineInfo className="inline" />
                </Tooltip>
              </FormHelperText>
            </Center>
          </FormControl>
          <Button w={"full"} colorScheme="blue" type="submit">
            {isLoading ? <Spinner /> : "Continue"}
          </Button>
        </Box>
      </form>
    </VStack>
  );
};

export default PasscodeForm;
