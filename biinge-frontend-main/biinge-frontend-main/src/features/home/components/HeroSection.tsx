import { Box, Flex } from "@chakra-ui/react";
import React from "react";
import HeroTexts from "./ui/HeroTexts";
import TryItInput from "./ui/TryItInput";
import Image from "next/image";
import Infograph from "@assets/home/infographic.png";

const HeroSection = () => {
  return (
    <Box w={"full"}>
      <HeroTexts />
      <TryItInput />
      <Flex
        w={"full"}
        h={"auto"}
        my={5}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Image
          src={Infograph}
          alt="Infograph"
          style={{ width: "full", height: "auto" }}
        />
      </Flex>
    </Box>
  );
};

export default HeroSection;
