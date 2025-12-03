import { Box, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
// import successStoriesLg from "@assets/home/success-stories-lg.svg";
import sl1 from "@assets/home/success1Lg.png";
import sl2 from "@assets/home/success2lg.png";
import sl3 from "@assets/home/success3lg.png";
import sl4 from "@assets/home/success4lg.png";

const SuccessStories = () => {
  return (
    <Box w={"full"} pt={"100px"} bg={"#E5ECFF"} px={[5]} pb={"50px"}>
      <Heading
        as={"h2"}
        size={["xl", "4xl"]}
        color={"brand.primary"}
        textAlign={"center"}
      >
        Newsletter Strategy Success Stories
      </Heading>
      <SimpleGrid columns={3} spacing={2} mt={10} hideBelow={"sm"}>
        <Box w={"full"}>
          <Image
            src={sl1}
            style={{ width: "100%", height: "auto" }}
            alt="Success Stories"
          />
        </Box>
        <Box className="space-y-3">
          <Box w={"full"}>
            <Image
              src={sl2}
              style={{ width: "100%", height: "50%" }}
              alt="Success Stories"
            />
          </Box>
          <Box w={"full"}>
            <Image
              src={sl3}
              style={{ width: "100%", height: "50%" }}
              alt="Success Stories"
            />
          </Box>
        </Box>
        <Box w={"full"}>
          <Image src={sl4} alt="Success Stories" />
        </Box>
      </SimpleGrid>
      <Flex
        my={10}
        w={"full"}
        justifyContent={"center"}
        alignItems={"center"}
        flexDirection={"column"}
        hideFrom={"sm"}
        gap={3}
      >
        <Image
          src={sl1}
          alt="Success Stories"
          style={{ width: "100%", height: "100%" }}
        />
        <Image
          src={sl2}
          alt="Success Stories"
          style={{ width: "100%", height: "100%" }}
        />
        <Image
          src={sl3}
          alt="Success Stories"
          style={{ width: "100%", height: "100%" }}
        />
        <Image
          src={sl4}
          alt="Success Stories"
          style={{ width: "100%", height: "100%" }}
        />
      </Flex>
    </Box>
  );
};

export default SuccessStories;
