import React, { PropsWithChildren } from "react";
import AuthHeader from "./AuthHeader";
import { Box, Stack } from "@chakra-ui/react";

type AuthLayoutProps = PropsWithChildren<{ hideHeader?: boolean }>;

const AuthLayout = ({ children, hideHeader }: AuthLayoutProps) => {
  return (
    <Stack
      direction={"column"}
      justifyContent={"center"}
      alignItems={"center"}
      w={"full"}
    >
      {!hideHeader && (
        <Box>
          <AuthHeader />
        </Box>
      )}
      {children}
    </Stack>
  );
};

export default AuthLayout;
