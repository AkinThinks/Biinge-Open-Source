"use client";
import React, { useEffect, useState } from "react";
import SigninForm from "./components/SigninForm";
import { Box, Center, Flex, SimpleGrid, useMediaQuery } from "@chakra-ui/react";
import Carousel from "./components/ui/Carousel";
import PasscodeForm from "./components/PasscodeFormSignin";
import { withAlreadyAuth } from "@/hoc/withAuth";
import { USER_EMAIL_KEY } from "@/constants";
import { RegisterContextProvider } from "./components/partials/RegisterContext";
import CarouselV2 from "./components/ui/CarouselV2";

const SignIn = () => {
  // const [passcodeSent, setPasscodeSent] = useState(false);

  // useEffect(() => {
  //   const emailSent = localStorage.getItem(USER_EMAIL_KEY);
  //   if (emailSent) {
  //     setPasscodeSent(true);
  //   }
  // }, []);

  const [isLaptop] = useMediaQuery("(min-width: 1024px)");

  return (
    <Box w={"full"} h={"100vh"}>
      <SimpleGrid columns={!isLaptop ? 1 : 2} spacingX={"10"} h={"full"}>
        <Flex bg={"brand.white"} px={[5, 0]}>
          <RegisterContextProvider type="signin" />
        </Flex>
        <Flex
          justifyContent={"center"}
          alignItems={"center"}
          bg={"#F0F4FF"}
          h={"full"}
          className="hidden"
          display={isLaptop ? "flex" : "none"}
        >
          {/* <Carousel /> */}
          <CarouselV2 />
        </Flex>
      </SimpleGrid>
    </Box>
  );
};

// export default withAlreadyAuth(SignIn);
export default SignIn;
