"use client";
import { Box, Flex } from "@chakra-ui/react";
import React, { useState } from "react";
import FeatureItems from "./ui/FeatureItems";
import Image from "next/image";
import emailListView from "@assets/home/email-list-view.png";
import newsletterView from "@assets/home/newsletter-view.png";
import subsView from "@assets/home/subs-vew.png";
import monetizationView from "@assets/home/monetization-view.png";
import StyleableButton from "@/components/ui/StyleableButton";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import routes from "@/constants/routes";
import { ONBOARDING_KEY, REGISTER_KEY } from "@/constants";
import { useRouter } from "next/navigation";

const views = [emailListView, newsletterView, subsView, monetizationView];

const FeatureSection = () => {
  const [index, setIndex] = useState<number>(0);

  const router = useRouter();

  const handleGetStarted = () => {
    localStorage.removeItem(ONBOARDING_KEY);
    localStorage.removeItem(REGISTER_KEY);
    router.push(routes.signup);
  };

  const updateIndex = (index: number) => setIndex(index);
  return (
    <Box w={"full"} my={10}>
      <FeatureItems index={index} setIndex={updateIndex} />
      <Box w={"full"} my={5} px={[5, 10]}>
        <Flex
          w={"full"}
          bg={"#F5F8FA"}
          justifyContent={"center"}
          borderRadius={"2xl"}
          pt={[5, 20]}
          px={10}
        >
          <Image
            style={{ width: "100%", height: "auto" }}
            src={views[index]}
            alt="feature-view"
          />
        </Flex>
      </Box>
      <Flex w={"full"} my={10} justifyContent={"center"}>
        <StyleableButton
          onClick={handleGetStarted}
          w={[300, 400]}
          size={["md", "lg"]}
          rightIcon={<FaArrowRightLong />}
        >
          Get Started
        </StyleableButton>
      </Flex>
    </Box>
  );
};

export default FeatureSection;
