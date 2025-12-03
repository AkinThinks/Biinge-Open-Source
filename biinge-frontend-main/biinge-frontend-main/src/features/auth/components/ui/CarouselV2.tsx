"use client";
import { Box, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import React, { useEffect } from "react";
import emailListImg from "@assets/carousel/email-list.svg";
// import monetizationImg from "@assets/carousel/monetization.svg";
import newMonetizationImg from "@assets/carousel/new-monetization.svg";
import subscribersImg from "@assets/carousel/subscribers-view.svg";
import youtubeNewsletterImg from "@assets/carousel/youtube-newsletter.svg";
import Image from "next/image";

const data = [
  {
    title: "Effortless Email List Building",
    description: "Own your audience: Direct connection beyond YouTube",
    image: emailListImg,
  },
  {
    title: "Youtube to Newsletter",
    description: "Streamlined process: Video to newsletter to subscriber inbox",
    image: youtubeNewsletterImg,
  },
  {
    title: "Engage Subscribers; Boost Views",
    description: "Drive traffic back to your channel, increasing watch time",
    image: subscribersImg,
  },
  {
    title: "New Monetization Channels",
    description: "Unlock premium newsletter subscriptions and sponsorships",
    image: newMonetizationImg,
  },
  //   {
  //     title: "New Monetization",
  //     description: "Monetize your content with ease",
  //     image: newMonetizationImg,
  //   },
];

const CarouselV2 = () => {
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  return (
    <Box width={"full"} h={"full"}>
      <Stack
        direction={"column"}
        alignItems={"center"}
        h={"full"}
        justifyContent={"center"}
      >
        <Box w={"95%"}>
          <Image
            style={{ width: "100%" }}
            src={data[currentIndex].image}
            alt={data[currentIndex].title}
          />
        </Box>
        <HStack
          w={"full"}
          justifyContent={"center"}
          spacing={5}
          mt={100}
          mb={50}
        >
          <Box
            w={3}
            h={3}
            bg={currentIndex == 0 ? "brand.primary" : "brand.input"}
            borderRadius={"full"}
            onClick={() => setCurrentIndex(0)}
            className="hover:cursor-pointer"
          />
          <Box
            w={3}
            h={3}
            bg={currentIndex == 1 ? "brand.primary" : "brand.input"}
            borderRadius={"full"}
            onClick={() => setCurrentIndex(1)}
            className="hover:cursor-pointer"
          />
          <Box
            w={3}
            h={3}
            bg={currentIndex == 2 ? "brand.primary" : "brand.input"}
            borderRadius={"full"}
            onClick={() => setCurrentIndex(2)}
            className="hover:cursor-pointer"
          />
          <Box
            w={3}
            h={3}
            bg={currentIndex == 3 ? "brand.primary" : "brand.input"}
            borderRadius={"full"}
            onClick={() => setCurrentIndex(3)}
            className="hover:cursor-pointer"
          />
        </HStack>
        <VStack>
          <Text
            color={"brand.primary"}
            fontSize={"xx-large"}
            fontWeight={"bold"}
          >
            {data[currentIndex].title}
          </Text>
          <Text color={"#292929"} fontSize={"large"}>
            {data[currentIndex].description}
          </Text>
        </VStack>
      </Stack>
    </Box>
  );
};

export default CarouselV2;
