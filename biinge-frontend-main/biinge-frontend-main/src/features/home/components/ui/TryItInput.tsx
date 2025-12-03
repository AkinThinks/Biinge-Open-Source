"use client";

import StyleableButton from "@/components/ui/StyleableButton";
import { ONBOARDING_KEY, REGISTER_KEY, USER_EMAIL_KEY } from "@/constants";
import routes from "@/constants/routes";
import {
  Box,
  Flex,
  Input,
  InputGroup,
  InputRightElement,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";

const TryItInput = () => {
  const router = useRouter();
  const {
    formState: { errors },
    register,
    getValues,
  } = useForm<{ email: string }>();
  const handleTryIt = () => {
    localStorage.setItem(
      USER_EMAIL_KEY,
      JSON.stringify({ email: getValues("email") })
    );
    localStorage.removeItem(ONBOARDING_KEY);
    localStorage.removeItem(REGISTER_KEY);
    router.push(routes.signup);
  };
  return (
    <Box w={"full"} py={3}>
      <Flex
        flexDirection={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        w={"full"}
        h={"full"}
      >
        <Box w={[350, 500]} shadow={"lg"}>
          <InputGroup size={"lg"}>
            <Input
              placeholder="you@email.com"
              {...register("email", { required: true })}
              type="email"
            />
            <InputRightElement w={"4rem"} h={"full"}>
              <StyleableButton size={"sm"} onClick={handleTryIt}>
                Try it
              </StyleableButton>
            </InputRightElement>
          </InputGroup>
        </Box>
      </Flex>
    </Box>
  );
};

export default TryItInput;
