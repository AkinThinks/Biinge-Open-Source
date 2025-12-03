"use client";

import { Box, Flex, Stack, useMediaQuery } from "@chakra-ui/react";
import React from "react";
import logo from "@assets/images/biinge-logo.svg";
import Image from "next/image";
import StyleableButton from "@/components/ui/StyleableButton";
import routes from "@/constants/routes";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import { ONBOARDING_KEY, REGISTER_KEY } from "@/constants";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isMdAbove] = useMediaQuery("(min-width: 640px)");

  const router = useRouter();

  const handleGetStarted = () => {
    localStorage.removeItem(ONBOARDING_KEY);
    localStorage.removeItem(REGISTER_KEY);
    router.push(routes.signup);
  };

  return (
    <Box w={"full"} h={"75px"} borderColor={"gray"} px={[5, 10]}>
      <Flex
        w={"full"}
        h={"full"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Link href={routes.home}>
          <Image
            src={logo}
            alt={"Biinge Logo"}
            width={!isMdAbove ? 120 : 230}
            height={!isMdAbove ? 120 : 230}
          />
        </Link>
        {/* TODO: uncomment in next phase */}
        {/* <Stack direction={["row-reverse", "row"]} spacing={4}>
          <StyleableButton
            size={["sm", "md", "lg"]}
            rightIcon={!isMdAbove ? <></> : <FaArrowRightLong />}
            onClick={handleGetStarted}
          >
            {!isMdAbove ? "Get started" : "Get started for free"}
          </StyleableButton>
          <Link href={routes.signin}>
            <StyleableButton
              bg={"none"}
              size={["sm", "md", "lg"]}
              color={"brand.primary"}
            >
              Sign In
            </StyleableButton>
          </Link>
        </Stack> */}
      </Flex>
    </Box>
  );
};

export default Navbar;
