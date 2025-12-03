import {
  Box,
  HStack,
  Button,
  Text,
  Stack,
  Flex,
  useToast,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import VideoCardForNewsletter from "../ui/VideoCardForNewsletter";
import SkeletonLoading from "../ui/SkeletonLoading";
import NewsletterBox from "../ui/NewsletterBox";
import OnboardContent from "../ui/OnboardContent";
import { useOnboardContext } from "../partials/OnboardContext";
import { useGenerateStyleGuide } from "@/services/profile";
import StyleableButton from "@/components/ui/StyleableButton";
import StyleModal from "../ui/StyleModal";
import { useGenerateNewsletter } from "@/services/newsletter";

const NewsletterSampleStep = () => {
  const { updateData, data, generateStyle, setShowHeader, handlePrevStep } =
    useOnboardContext();

  const {
    data: newsletter,
    isLoading: isGeneratingNewsletter,
    isSuccess: isNewsletterSuccess,
    isError: isNewsletterError,
    error: newsletterError,
    mutate: mutateNewsletter,
  } = useGenerateNewsletter();

  const [showStyle, setShowStyle] = useState(false);

  const toast = useToast();

  const {
    isLoading,
    mutate,
    data: style,
    isSuccess,
    isError,
    error,
  } = generateStyle;

  const handleTrain = () =>
    mutateNewsletter({ videoId: data.topmostVideo?.id! });

  useEffect(() => {
    if (isNewsletterSuccess && newsletter.data) {
      updateData({ sampleNewsletter: newsletter.data.content });
    }

    if (isNewsletterError) {
      toast({
        title: "Error",
        description: newsletterError.toString(),
        status: "error",
        duration: 9000,
        isClosable: true,
      });
    }
  }, [isGeneratingNewsletter, isNewsletterSuccess, isNewsletterError]);

  useEffect(() => {
    if (isSuccess && style?.data) {
      updateData({
        styleGuide: style.data.style,
      });

      toast({
        title: "Style Guide Generated",
        description:
          "Your style guide has been successfully generated. Now creating your newsletter.",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
    }

    if (isError) {
      toast({
        title: "Error",
        description: error.toString(),
        status: "error",
        duration: 9000,
        isClosable: true,
      });

      handlePrevStep();
    }
  }, [isLoading, isSuccess, isError]);

  useEffect(() => {
    setShowHeader(true);
  }, []);

  useEffect(() => {
    if (isSuccess && !newsletter?.data.content) {
      mutateNewsletter({ videoId: data.topmostVideo?.id! });
    }
  }, [isSuccess, style]);

  return (
    <OnboardContent
      header="Newsletter Sample"
      subheader="Here's a sneek peek at how your newsletters could look and feel."
    >
      <Box w={["100vw", "3xl"]}>
        <Flex
          alignItems={["flex-start", "center"]}
          justifyContent={["center", "space-between"]}
          p={5}
          flexDirection={["column", "row"]}
          w={"full"}
          overflow={"hidden"}
        >
          <Box>
            <StyleableButton
              bg={"none"}
              color={"brand.primary"}
              onClick={() => setShowStyle(true)}
              size={["sm", "md"]}
            >
              See/Edit Newsletter
            </StyleableButton>
          </Box>
          <Stack
            direction={"row"}
            spacing={1}
            w={"full"}
            justifyContent={["flex-start", "flex-end"]}
          >
            <StyleableButton
              bg={"#F5F5F5"}
              color={"brand.primary"}
              size={["sm", "md"]}
              hidden
            >
              Skip to Dashboard
            </StyleableButton>
            <StyleableButton size={["sm", "md"]}>
              Broadcast to Audience
            </StyleableButton>
          </Stack>
        </Flex>
        <VideoCardForNewsletter onclick={handleTrain} />
        {isLoading || isGeneratingNewsletter ? (
          <SkeletonLoading />
        ) : (
          <NewsletterBox />
        )}
      </Box>
      <StyleModal open={showStyle} handleClose={() => setShowStyle(false)} />
    </OnboardContent>
  );
};

export default NewsletterSampleStep;
