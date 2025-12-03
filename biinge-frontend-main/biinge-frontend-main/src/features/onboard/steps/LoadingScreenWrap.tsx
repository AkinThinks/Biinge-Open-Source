import React, { useEffect } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";
import OnboardContent from "../ui/OnboardContent";
import { useOnboardContext } from "../partials/OnboardContext";
import { useGetYoutubeVideos } from "@/services/profile";
import { useToast } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import routes from "@/constants/routes";

const LoadingScreenWrap = () => {
  const { setShowHeader, setVideos, handleNextStep, updateData } =
    useOnboardContext();

  const router = useRouter();

  const { data, isError, error, isSuccess } = useGetYoutubeVideos({});

  const toast = useToast();

  useEffect(() => setShowHeader(false), []);

  useEffect(() => {
    if (data?.data) {
      setVideos(data.data.items);
      handleNextStep();
      updateData({ topmostVideo: data.data.items[0] });
    }

    if (isError) {
      toast({
        status: "error",
        title: "Failed to retrieve videos",
        description: error.toString(),
        duration: 9000,
        isClosable: true,
      });
      router.push(routes.signup);
    }
  }, [data, isSuccess, isError]);
  return (
    <OnboardContent>
      <LoadingScreen />
    </OnboardContent>
  );
};

export default LoadingScreenWrap;
