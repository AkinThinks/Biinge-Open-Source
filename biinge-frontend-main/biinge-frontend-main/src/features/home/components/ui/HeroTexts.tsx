"use client";
import { Box, Flex, Heading, Text, useMediaQuery } from "@chakra-ui/react";
import React from "react";

const HeroTexts = () => {
  const [isTab] = useMediaQuery("(min-width: 768px)");
  return (
    <Box h={"350px"}>
      <Flex
        flexDirection={"column"}
        justifyContent={"center"}
        // alignItems={"center"}
        w={"full"}
        h={"full"}
      >
        <Heading
          color={"brand.primary"}
          as={"h1"}
          size={["2xl", "4xl"]}
          textAlign={"center"}
          my={5}
          px={5}
        >
          Own, Grow and Monetize Your <br hidden={!isTab} />
          YouTube Audience With Ease
        </Heading>
        <Text
          textAlign={"center"}
          color={"#292929"}
          fontSize={["large", "xx-large"]}
        >
          The AI-Powered Newsletter Platform for <br hidden={isTab} />{" "}
          <span className="text-[#7C4EFE]">YouTube Content Creators</span>
        </Text>
        <Text
          color={"#292929"}
          textAlign={"center"}
          fontSize={["large", "xx-large"]}
        >
          Our intelligent assistant works for you while <br hidden={isTab} />
          you sleep
        </Text>
      </Flex>
    </Box>
  );
};

export default HeroTexts;
