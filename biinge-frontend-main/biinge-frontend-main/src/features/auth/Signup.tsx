"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Center,
  Flex,
  SimpleGrid,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Carousel from "./components/ui/Carousel";
import PasscodeStep from "./components/steps/PasscodeStep";
import EmailStep from "./components/steps/EmailStep";
import { USER_EMAIL_KEY } from "@/constants";
import { withAlreadyAuth } from "@/hoc/withAuth";
import YoutubeChannelStep from "./components/steps/YoutubeChannelStep";
import LoadingScreen from "../../components/ui/LoadingScreen";
import AuthLayout from "./components/ui/AuthLayout";
import AuthContent from "./components/ui/AuthContent";
import { RegisterContextProvider } from "./components/partials/RegisterContext";
import CarouselV2 from "./components/ui/CarouselV2";

const SignUp = () => {
  // const [emailFound, setEmailFound] = useState(false);

  // useEffect(() => {
  //   const emailSent = localStorage.getItem(USER_EMAIL_KEY);
  //   if (emailSent) {
  //     setEmailFound(true);
  //   }
  // }, []);

  const [isLaptop] = useMediaQuery("(min-width: 1024px)");

  return (
    <Box w={"full"} maxH={"100vh"} h={"100vh"}>
      <SimpleGrid columns={!isLaptop ? 1 : 2} spacingX={"10"} h={"full"}>
        <Flex bg={"brand.white"} px={[5, 0]} h={"full"}>
          <RegisterContextProvider type="signup" />
        </Flex>
        <Flex
          justifyContent={"center"}
          alignItems={"center"}
          bg={"#F0F4FF"}
          h={"full"}
          display={isLaptop ? "flex" : "none"}
        >
          {/* <Carousel /> */}
          <CarouselV2 />
        </Flex>
      </SimpleGrid>
    </Box>
  );
};

// export default withAlreadyAuth(SignUp);
export default SignUp;
