import usePagePadding from "@/hooks/usePagePadding";
import { Stack } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import logo from "@assets/images/biinge-logo.svg";
import Image from "next/image";

const AuthHeader = () => {
  const padding = usePagePadding();

  return (
    <Stack
      direction="row"
      justifyContent={"space-between"}
      alignItems={"center"}
      sx={{ padding: `24px ${padding}` }}
      w={"full"}
    >
      <Link href={"/"}>
        <Image src={logo} alt="Biinge" />
      </Link>
    </Stack>
  );
};

export default AuthHeader;
