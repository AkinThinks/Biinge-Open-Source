import { Box, Divider, Flex, Skeleton, Text } from "@chakra-ui/react";
import React from "react";
import loaderIcon from "@assets/images/Loader.svg";
import Image from "next/image";

const SkeletonLoading = () => {
  return (
    <Box p={5}>
      <Box
        shadow={"md"}
        borderColor={"#656565"}
        borderRadius={"lg"}
        h={500}
        w={"full"}
        p={5}
      >
        <Skeleton w={"50%"} h={2} />
        <Box
          w={"full"}
          h={"200px"}
          display={"flex"}
          flexDirection={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          my={5}
          bgGradient={"linear(to-t, #EBEBEB, #F2F2F2)"}
          borderRadius={"lg"}
        >
          <Image src={loaderIcon} alt="loader" />
          <Text color={"brand.primary"} fontSize={"small"}>
            Creating your writing style guide...
          </Text>
          <Text color={"brand.primary"} fontSize={"x-small"}>
            Creating newsletter sample...
          </Text>
        </Box>
        <Box>
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Skeleton w={"full"} h={2} my={2} />
          <Divider mt={5} mb={1} />
          <Flex justifyContent={"center"} className="space-x-3">
            <Box w={6} bg={"#F2F2F2"} h={6} />
            <Box w={6} bg={"#EBEBEB"} h={6} />
            <Box w={6} bg={"#F2F2F2"} h={6} />
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default SkeletonLoading;
