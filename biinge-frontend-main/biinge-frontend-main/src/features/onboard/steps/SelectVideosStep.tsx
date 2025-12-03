import { Box, Button, Text } from "@chakra-ui/react";
import React, { useEffect } from "react";
import VideoList from "../ui/VideoList";
import StyleableButton from "@/components/ui/StyleableButton";
import { useOnboardContext } from "../partials/OnboardContext";
import OnboardContent from "../ui/OnboardContent";

const SelectVideosStep = () => {
  const { videos, data, setShowHeader, handleNextStep, generateStyle } =
    useOnboardContext();

  useEffect(() => {
    setShowHeader(true);
  }, []);
  return (
    <OnboardContent
      header="Train your AI"
      subheader="Select 1-3 of your recent videos to help us analyze and identify your tone, voice, and personality."
    >
      <Box>
        <VideoList videos={videos ?? []} />
        <Box p={5}>
          <StyleableButton
            w={"full"}
            isDisabled={data.videos.length < 1 || data.videos.length > 3}
            onClick={() => {
              generateStyle.mutate({ videoIds: data.videos });
              handleNextStep();
            }}
          >
            See newsletter template
          </StyleableButton>
        </Box>
      </Box>
    </OnboardContent>
  );
};

export default SelectVideosStep;
