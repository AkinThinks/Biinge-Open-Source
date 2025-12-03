"use client";

import React from "react";
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Stack,
  Text,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";
// Here we have used react-icons package for the icons
import { BiLeftArrowAlt, BiRightArrowAlt } from "react-icons/bi";
// And react-slick as our Carousel Lib
import Slider from "react-slick";
import emailListImg from "@assets/carousel/email-list.svg";
import monetizationImg from "@assets/carousel/monetization.svg";
import newMonetizationImg from "@assets/carousel/new-monetization.svg";
import subscribersImg from "@assets/carousel/subscribers-view.svg";
import youtubeNewsletterImg from "@assets/carousel/youtube-newsletter.svg";
import Image from "next/image";

// Settings for the slider
const settings = {
  dots: true,
  arrows: false,
  fade: true,
  infinite: true,
  autoplay: true,
  speed: 500,
  autoplaySpeed: 5000,
  slidesToShow: 1,
  slidesToScroll: 1,
};

export default function Carousel() {
  // As we have used custom buttons, we need a reference variable to
  // change the state
  const [slider, setSlider] = React.useState<Slider | null>(null);

  // These are the breakpoints which changes the position of the
  // buttons as the screen size changes
  const top = useBreakpointValue({ base: "90%", md: "50%" });
  const side = useBreakpointValue({ base: "30%", md: "10px" });

  // These are the images used in the slide
  const cards = [
    emailListImg,
    monetizationImg,
    newMonetizationImg,
    subscribersImg,
    youtubeNewsletterImg,
  ];

  return (
    <Box
      w={"full"}
      h={"full"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
    >
      <Flex
        flexDirection={"column"}
        justifyContent={"center"}
        height={"600px"}
        ml={100}
        width={"full"}
        overflow={"hidden"}
        bg={"pink"}
      >
        {/* CSS files for react-slick */}
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
        />
        <Slider {...settings} ref={(slider) => setSlider(slider)}>
          {cards.map((url, index) => (
            <Box key={index} height={"xl"}>
              <Image src={url} alt="Image" />
            </Box>
          ))}
        </Slider>
      </Flex>
    </Box>
  );

  return (
    <Box
      w={"full"}
      display={"flex"}
      flexDirection={"column"}
      justifyContent={"center"}
      alignItems={"center"}
    >
      <Box height={"600px"} width={"full"} overflow={"hidden"}>
        {/* CSS files for react-slick */}
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
        />

        <Slider {...settings} ref={(slider) => setSlider(slider)}>
          {cards.map((url, index) => (
            <Box
              key={index}
              height={"6xl"}
              position="relative"
              backgroundPosition="center"
              backgroundRepeat="no-repeat"
              backgroundSize="cover"
            >
              <Image src={url} alt="Image" />
            </Box>
          ))}
        </Slider>
      </Box>
      <VStack>
        <HStack bg={"brown"} w={"full"}>
          <Box w={2} h={2} bg={"brand.input"} borderRadius={"full"} />
          <Box w={2} h={2} bg={"brand.input"} borderRadius={"full"} />
          <Box w={2} h={2} bg={"brand.input"} borderRadius={"full"} />
          <Box w={2} h={2} bg={"brand.input"} borderRadius={"full"} />
          <Box w={2} h={2} bg={"brand.primary"} borderRadius={"full"} />
        </HStack>
      </VStack>
    </Box>
  );
}
