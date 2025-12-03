import { YouTubeVideoItem } from "@/services/profile/types";
import { timeAgo } from "@/utils/function/helper";
import {
  Box,
  Checkbox,
  Container,
  Flex,
  HStack,
  Image,
  Text,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useOnboardContext } from "../partials/OnboardContext";

interface Props {
  video: YouTubeVideoItem;
}
const VideoCard = ({ video }: Props) => {
  const [selected, setSelected] = useState<string | undefined>(undefined);
  const { updateData, data } = useOnboardContext();
  const id = data.videos.find((v) => v === video.id);

  const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    let videos = data.videos;
    if (e.target.checked) {
      videos.push(video.id);
      updateData({ videos });
      setSelected(video.id);
    } else {
      videos = videos.filter((v) => v !== video.id);
      updateData({ videos });
      setSelected(undefined);
    }
  };

  return (
    <Box
      my={3}
      shadow={"sm"}
      border={"1px"}
      borderColor={selected !== undefined ? "#00B5B8" : "brand.input"}
      borderRadius={"lg"}
      p={2}
    >
      <Flex justifyContent={"space-between"} alignItems={"center"}>
        <Image
          src={video.snippet.thumbnails.default.url}
          alt={video.snippet.title}
          boxSize={["45px", "76px"]}
          borderRadius={"lg"}
        />
        <Container>
          <Text color={"brand.primary"} fontWeight={"semibold"}>
            {video.snippet.title}
          </Text>
          <Text>
            {video.statistics.viewCount} views •{" "}
            {timeAgo(video.snippet.publishedAt)}
          </Text>
        </Container>
        <Box>
          <Checkbox onChange={handleCheck} checked={false} />
        </Box>
      </Flex>
    </Box>
  );
};

export default VideoCard;
