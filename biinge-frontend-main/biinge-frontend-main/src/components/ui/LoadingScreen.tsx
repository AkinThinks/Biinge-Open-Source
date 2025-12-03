"use client";
import { Box, Center, Container, Progress, Text } from "@chakra-ui/react";
import React from "react";
import { Centered } from "./Centered";
import Link from "next/link";
import Image from "next/image";
import logo from "@assets/images/biinge-logo.svg";

interface Props {
  classes?: string;
}

const LoadingScreen = ({ classes }: Props) => {
  return (
    <Box
      className={`bg-white w-screen h-screen flex justify-center items-center flex-col ${classes}`}
    >
      <Link href={"/"}>
        <Image src={logo} alt="Biinge" />
      </Link>
      <Progress
        isIndeterminate
        size={"xs"}
        value={20}
        w={[300, 500]}
        borderRadius={"full"}
        colorScheme={"brand.primary"}
        h={1}
        mt={5}
      />
    </Box>
  );
};

export default LoadingScreen;
