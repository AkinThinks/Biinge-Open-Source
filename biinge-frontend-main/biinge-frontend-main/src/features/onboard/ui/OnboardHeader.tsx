import { Box, Flex, Stack } from "@chakra-ui/react";
import React from "react";
import UserAvatar from "./UserAvatar";
import usePagePadding from "@/hooks/usePagePadding";
import Link from "next/link";
import Image from "next/image";
import logo from "@assets/images/biinge-logo.svg";

const OnboardHeader = () => {
  const padding = usePagePadding();

  return (
    <Stack>
      <Box w={"full"} h={"55px"} shadow={"sm"}>
        <Flex w={"full"} justifyContent={"end"} alignItems={"center"}>
          <UserAvatar />
        </Flex>
      </Box>
      <Box h={"80px"} w={"full"}>
        <Stack
          direction="row"
          justifyContent={"center"}
          alignItems={"center"}
          w={"full"}
          h={"full"}
        >
          <Link href={"/"}>
            <Image src={logo} alt="MYBiiNGE" />
          </Link>
        </Stack>
      </Box>
    </Stack>
  );
};

export default OnboardHeader;
