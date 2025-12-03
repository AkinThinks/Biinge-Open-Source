import { Box, Flex, Spinner, Text } from "@chakra-ui/react";
import React from "react";

const VerifyLoader = ({ isLoading }: { isLoading: boolean }) => {
  return (
    <Box w={"full"} mt={10}>
      <Flex
        w={"full"}
        h={"full"}
        justifyContent={"center"}
        alignItems={"center"}
        flexDirection={"column"}
      >
        <Text
          fontSize={["x-large", "xxx-large"]}
          color={"brand.primary"}
          fontWeight={"bold"}
        >
          {isLoading ? "Verifying your email..." : ""}
        </Text>
        {isLoading && <Spinner mt={10} size={"lg"} />}
      </Flex>
    </Box>
  );
};

export default VerifyLoader;
