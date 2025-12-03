import { Box, Button, Flex, HStack, Image, Text } from "@chakra-ui/react";
import React from "react";
import { useOnboardContext } from "../partials/OnboardContext";
import { timeAgo } from "@/utils/function/helper";
import StyleableButton from "@/components/ui/StyleableButton";
import Link from "next/link";
import { FaArrowsRotate } from "react-icons/fa6";

interface Props {
  onclick: () => void;
}

const VideoCardForNewsletter = ({ onclick }: Props) => {
  const { data } = useOnboardContext();
  const video = data?.topmostVideo;

  return (
    <Box p={5}>
      <Box
        shadow={"sm"}
        border={["none", "1px"]}
        borderColor={["", "brand.input"]}
        borderRadius={"lg"}
        w={"full"}
        p={3}
      >
        <Text
          color={"brand.primary"}
          fontSize={"small"}
          mb={2}
          fontWeight={"semibold"}
        >
          Video Reference
        </Text>
        <Flex
          justifyContent={"space-between"}
          alignItems={["flex-start", "center"]}
          flexDirection={["column", "row"]}
          className="space-y-5 md:space-y-0"
        >
          <HStack spacing={5}>
            <Link href={`https://www.youtube.com/watch?v=${video?.id}`}>
              <Image
                src={video?.snippet.thumbnails.default.url}
                alt={video?.snippet.title}
                borderRadius={"5px"}
              />
            </Link>
            <Box ml={3}>
              <Link href={`https://www.youtube.com/watch?v=${video?.id}`}>
                <Text color={"brand.primary"} fontWeight={"semibold"}>
                  {video?.snippet.title}
                </Text>
              </Link>
              <Text>
                {video?.statistics.viewCount} views •{" "}
                {timeAgo(video?.snippet.publishedAt!)}
              </Text>
            </Box>
          </HStack>
          <Box>
            <StyleableButton
              leftIcon={<FaArrowsRotate />}
              bg={"#F5F5F5"}
              color={"brand.primary"}
              size={"sm"}
              onClick={onclick}
            >
              Rewrite Newsletter
            </StyleableButton>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
};

export default VideoCardForNewsletter;
