import { Box, Heading } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import howItWorksLg from "@assets/home/howitworks-lg.svg";
import how1 from "@assets/home/how1sm.svg";
import how2 from "@assets/home/how2sm.svg";
import how3 from "@assets/home/how3sm.svg";
import how4 from "@assets/home/how4sm.svg";

const HowItWorksSection = () => {
  return (
    <Box w={"full"} py={"100px"}>
      <Heading
        as={"h2"}
        size={["xl", "4xl"]}
        color={"brand.primary"}
        textAlign={"center"}
      >
        How it Works
      </Heading>
      <Box
        w={"full"}
        mt={"100px"}
        display="flex"
        justifyContent="center"
        hideBelow={"sm"}
      >
        <Image
          src={howItWorksLg}
          alt="How it works"
          style={{ width: "100%" }}
        />
      </Box>
      <Box
        hideFrom={"sm"}
        w={"full"}
        h={"auto"}
        mt={"100px"}
        display="flex"
        justifyContent="center"
        flexDirection={"column"}
      >
        <Image
          src={how1}
          alt="How it works"
          style={{ width: "100%", height: "auto" }}
        />
        <Image
          src={how2}
          alt="How it works"
          style={{ width: "100%", height: "auto" }}
        />
        <Image
          src={how3}
          alt="How it works"
          style={{ width: "100%", height: "auto" }}
        />
        <Image
          src={how4}
          alt="How it works"
          style={{ width: "100%", height: "auto" }}
        />
      </Box>
    </Box>
  );
};

export default HowItWorksSection;
