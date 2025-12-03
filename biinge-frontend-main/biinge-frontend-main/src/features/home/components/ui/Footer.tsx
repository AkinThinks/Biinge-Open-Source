"use client";

import {
  Box,
  Divider,
  Flex,
  HStack,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import logo from "@assets/images/logo-white.svg";
import Link from "next/link";
import { FaDiscord, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  const [isMdAbove] = useMediaQuery("(min-width: 480px)");

  return (
    <Box
      w={"full"}
      bg={"brand.primary"}
      py={["30px", "50px"]}
      px={[5, "150px"]}
    >
      <Flex
        w={"full"}
        justifyContent={"space-between"}
        flexDirection={["column", "row"]}
        gap={[5, 0]}
      >
        <Box>
          <Image src={logo} alt="MYBiiNGE Logo" />
        </Box>
        <HStack
          spacing={[5]}
          flexDirection={["row-reverse", "row"]}
          justifyContent={["flex-end"]}
        >
          <Link href="tel:+1(201)500-2007">
            <Text fontSize={"larger"} color={"brand.white"}>
              +1 (201) 500-2007
            </Text>
          </Link>
          <Link href="mailto:   hello@mybiinge.com">
            <Text fontSize={"larger"} color={"brand.white"}>
              hello@mybiinge.com
            </Text>
          </Link>
        </HStack>
      </Flex>
      <Divider mt={[10, 20]} mb={[10]} color={"brand.white"} />
      <Flex w={"full"} justifyContent={"space-between"}>
        <Text fontSize={["small", "larger"]} color={"brand.white"}>
          © 2021 MYBiiNGE, Inc. All rights reserved.
        </Text>
        <HStack spacing={[3, 5]}>
          <Link href={""}>
            <FaXTwitter color="white" size={!isMdAbove ? 20 : 30} />
          </Link>
          <Link href={""}>
            <FaLinkedin color="white" size={!isMdAbove ? 20 : 30} />
          </Link>
          <Link href={""}>
            <FaDiscord color="white" size={!isMdAbove ? 20 : 30} />
          </Link>
          <Link href={""}>
            <FaYoutube color="white" size={!isMdAbove ? 20 : 30} />
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Footer;
