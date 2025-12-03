import { Box, Stack } from "@chakra-ui/react";
import React, { PropsWithChildren } from "react";
import OnboardHeader from "./OnboardHeader";

type OnboardLayoutProps = PropsWithChildren<{ hideHeader?: boolean }>;

const OnboardLayout = ({ children, hideHeader }: OnboardLayoutProps) => {
  return (
    <Stack direction={"column"} w={"full"} bg={"brand.white"}>
      {!hideHeader ? (
        <Box>
          <OnboardHeader />
        </Box>
      ) : (
        <></>
      )}
      {children}
    </Stack>
  );
};

export default OnboardLayout;
