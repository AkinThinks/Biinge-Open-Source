"use client";
import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import React from "react";

import why1 from "@assets/home/why1.svg";
import why2 from "@assets/home/why2.svg";
import why1sm from "@assets/home/why1sm.svg";
import Image from "next/image";
import StyleableButton from "@/components/ui/StyleableButton";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import routes from "@/constants/routes";
import { ONBOARDING_KEY, REGISTER_KEY } from "@/constants";
import { useRouter } from "next/navigation";

const WhyBiinge = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    localStorage.removeItem(ONBOARDING_KEY);
    localStorage.removeItem(REGISTER_KEY);
    router.push(routes.signup);
  };
  return (
    <Box w={"full"} py={"100px"}>
      <Heading
        as={"h2"}
        size={["xl", "4xl"]}
        color={"brand.primary"}
        textAlign={"center"}
      >
        Why YouTubers Need <br />
        MyBiiNGE
      </Heading>
      <Flex
        w={"full"}
        py={"100px"}
        px={[5, 10]}
        justifyContent={"center"}
        flexDirection={"row"}
        hideBelow={"sm"}
        gap={1}
      >
        <Box w={["full", "40%"]}>
          <Image
            src={why1}
            alt="Why Biinge 1"
            style={{ width: "100%", height: "auto" }}
          />
        </Box>
        <Box w={["full", "60%"]}>
          <Image
            src={why2}
            alt="Why Biinge 2"
            style={{ width: "100%", height: "auto" }}
          />
        </Box>
      </Flex>
      <Flex
        w={"full"}
        py={"100px"}
        px={["15px"]}
        justifyContent={"center"}
        flexDirection={"column"}
        hideFrom={"sm"}
        gap={3}
      >
        <Box w={["full", "500px"]}>
          <Image src={why1sm} alt="Why Biinge 1" style={{ width: "100%" }} />
        </Box>
        <Box w={["full", "700px"]}>
          <Image src={why2} alt="Why Biinge 2" style={{ width: "100%" }} />
        </Box>
      </Flex>
      <Flex w={"full"} justifyContent={"center"} gap={5}>
        <Flex
          w={"full"}
          justifyContent={"center"}
          gap={4}
          flexDirection={["column", "row"]}
          px={[5, 10]}
        >
          <Box
            w={["full", "40%"]}
            border={"dashed"}
            borderColor={"#DDD"}
            borderRadius={"xl"}
            p={3}
          >
            <Text fontSize={["larger", "xx-large"]}>
              Increase Subscriber Engagement by reaching them through multiple
              channels
            </Text>
          </Box>
          <Box
            py={"55px"}
            px={7}
            w={["full", "60%"]}
            bg={"brand.primary"}
            borderRadius={"xl"}
          >
            <Text fontSize={["larger", "xx-large"]} color={"brand.white"}>
              Unlock New Monetization Opportunities with premium newsletter
              offerings
            </Text>
            <StyleableButton
              onClick={handleGetStarted}
              bg={"brand.white"}
              color={"brand.primary"}
              rightIcon={<FaArrowRightLong />}
              mt={3}
              size={["sm", "lg"]}
            >
              Get started for free
            </StyleableButton>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};

export default WhyBiinge;
