import { Box, Container, Text, VStack } from "@chakra-ui/react";
import React from "react";
import VideoCard from "./VideoCard";
import { YouTubeVideoItem } from "@/services/profile/types";

interface Props {
  videos: YouTubeVideoItem[];
}
const VideoList = ({ videos }: Props) => {
  return (
    <Box>
      <Box p={5}>
        <Text fontWeight={"semibold"}>Recent Videos</Text>
        {videos.length > 0 &&
          videos.map((video) => <VideoCard video={video} key={video.id} />)}
      </Box>
    </Box>
  );
};

export default VideoList;
