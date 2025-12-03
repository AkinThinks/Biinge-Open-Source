import { Centered } from "@/components/ui/Centered";
import { RowStack } from "@/components/ui/RowStack";
import StyleableButton from "@/components/ui/StyleableButton";
import usePagePadding from "@/hooks/usePagePadding";
import { Box, Container, Text } from "@chakra-ui/react";
import React, { PropsWithChildren } from "react";
import { MdArrowBack } from "react-icons/md";

type OnboardContentProps = PropsWithChildren<{
  header?: string;
  subheader?: string;
  handleGoBack?: () => void;
  disableBorder?: boolean;
  handlePrevStep?: (targetIdx?: number) => void;
  clearData?: () => void;
}>;

const OnboardContent = ({
  children,
  clearData,
  disableBorder,
  handleGoBack,
  handlePrevStep,
  header,
  subheader,
}: OnboardContentProps) => {
  const padding = usePagePadding();
  return (
    <Centered>
      <Box
        sx={{
          borderRadius: "xl",
          background: "brand.white",
          shadow: ["none", "md"],
        }}
        p={5}
        mt={[0, 20]}
      >
        <RowStack
          justifyContent={"space-between"}
          sx={{ marginBottom: "24px" }}
        >
          {handleGoBack && (
            <StyleableButton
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
            </StyleableButton>
          )}
        </RowStack>

        {header && (
          <Text
            color={"brand.primary"}
            fontSize={["x-large", "xxx-large"]}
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
              textAlign={"center"}
              fontSize={["medium", "large"]}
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

export default OnboardContent;
