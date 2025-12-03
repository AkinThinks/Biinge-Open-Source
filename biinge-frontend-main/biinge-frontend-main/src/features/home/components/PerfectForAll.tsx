"use client";
import StyleableButton from "@/components/ui/StyleableButton";
import routes from "@/constants/routes";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";
import customizationLg from "@assets/home/cutomization-lg.svg";
import customizationSm from "@assets/home/customization-sm.svg";
import qAcomplianceLg from "@assets/home/qa-compliance-lg.svg";
import qAcomplianceSm from "@assets/home/qa-compliance-sm.svg";
import { ONBOARDING_KEY, REGISTER_KEY } from "@/constants";
import { useRouter } from "next/navigation";

const PerfectForAll = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    localStorage.removeItem(ONBOARDING_KEY);
    localStorage.removeItem(REGISTER_KEY);
    router.push(routes.signup);
  };

  return (
    <Box w={"full"}>
      <Flex
        w={"full"}
        flexDirection={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        bg={"brand.white"}
        py={"100px"}
      >
        <Heading
          as={"h2"}
          size={["xl", "4xl"]}
          textAlign={"center"}
          color={"brand.primary"}
        >
          Perfect for All Types of Content
        </Heading>
        <Text
          mt={5}
          fontSize={["large", "xx-large"]}
          textAlign={"center"}
          color={"#374A5C"}
          className="prose"
          px={5}
        >
          Utilize MyBiiNGE AI Trained on Specialized Content: Our algorithms
          grasp complex <br className="hidden md:block" /> topics across various
          fields, from industry insights and expert tips to in-depth{" "}
          <br className="hidden md:block" />
          analysis and market trends, tailored to your specific needs.
        </Text>
        <Box mt={10}>
          <StyleableButton
            onClick={handleGetStarted}
            size={"lg"}
            rightIcon={<FaArrowRightLong />}
          >
            Get started for free
          </StyleableButton>
        </Box>
      </Flex>
      <Box w={"full"} hideBelow={"sm"}>
        <Image
          style={{ width: "100%" }}
          src={customizationLg}
          alt="Customization"
        />
      </Box>
      <Box w={"full"} hideFrom={"sm"} px={[5]}>
        <Image
          style={{ width: "100%" }}
          src={customizationSm}
          alt="Customization"
        />
      </Box>
      <Box w={"full"} mt={"150px"} mb={"100px"} hideBelow={"sm"}>
        <Image
          style={{ width: "100%" }}
          src={qAcomplianceLg}
          alt="Q&A Compliance"
        />
      </Box>
      <Box w={"full"} mt={"150px"} mb={"100px"} hideFrom={"sm"}>
        <Image
          style={{ width: "100%" }}
          src={qAcomplianceSm}
          alt="Q&A Compliance"
        />
      </Box>
    </Box>
  );
};

export default PerfectForAll;
