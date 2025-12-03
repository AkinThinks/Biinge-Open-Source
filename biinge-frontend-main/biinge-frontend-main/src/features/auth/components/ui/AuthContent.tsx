"use client";
import { Centered } from "@/components/ui/Centered";
import { RowStack } from "@/components/ui/RowStack";
import usePagePadding from "@/hooks/usePagePadding";
import { Box, Button, Container, Text } from "@chakra-ui/react";
import React, { PropsWithChildren } from "react";
import { MdArrowBack } from "react-icons/md";

type AuthContentProps = PropsWithChildren<{
  header?: string;
  subheader?: string;
  handleGoBack?: () => void;
  disableBorder?: boolean;
  handlePrevStep?: (targetIdx?: number) => void;
  clearData?: () => void;
}>;
const AuthContent = ({
  children,
  clearData,
  disableBorder,
  handleGoBack,
  handlePrevStep,
  header,
  subheader,
}: AuthContentProps) => {
  const padding = usePagePadding();

  return (
    <Centered>
      <Box
        sx={{
          borderRadius: "xl",
          background: "brand.white",
          shadow: "md",
        }}
        p={5}
      >
        <RowStack
          justifyContent={"space-between"}
          sx={{ marginBottom: "24px" }}
        >
          {handleGoBack && (
            <Button
              variant="text"
              color="primary"
              onClick={() => handleGoBack()}
              sx={{
                padding: "3px 0",
                paddingLeft: 0,
              }}
              leftIcon={<MdArrowBack color="primary" />}
            >
              Back
            </Button>
          )}
        </RowStack>

        {header && (
          <Text
            color={"brand.primary"}
            fontSize={["x-large", "xx-large"]}
            fontWeight={"bold"}
            sx={{
              textAlign: "center",
            }}
          >
            {header}
          </Text>
        )}

        {subheader && (
          <Container>
            <Text
              color={"brand.subtext"}
              fontSize={["large", "x-large"]}
              sx={{
                fontWeight: 500,
                marginTop: "9px",
                textAlign: "center",
              }}
            >
              {subheader}
            </Text>
          </Container>
        )}
        <Box
          sx={{
            marginTop: header || subheader ? "32px" : "0",
          }}
        >
          {children}
        </Box>
      </Box>
    </Centered>
  );
};

export default AuthContent;
