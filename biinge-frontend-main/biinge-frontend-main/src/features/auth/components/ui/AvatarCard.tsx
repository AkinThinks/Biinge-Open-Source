import { useGetYoutubeProfile } from "@/services/auth";
import { CreateProfilePayload } from "@/services/auth/types";
import { Avatar, Box, Center, Spinner, Stack, Text } from "@chakra-ui/react";
import React, { useEffect } from "react";
import { useRegisterContext } from "../partials/RegisterContext";

interface Props {
  username: string;
  setProfileFn: (profile: CreateProfilePayload) => void;
}
const AvatarCard = ({ username, setProfileFn }: Props) => {
  const { data, isLoading, refetch, isSuccess } = useGetYoutubeProfile({
    username,
  });

  const { updateData } = useRegisterContext();

  useEffect(() => {
    refetch();
  }, [username]);

  useEffect(() => {
    if (data?.data) {
      const {
        channelName,
        channelDescription,
        bannerImage,
        channelId,
        country,
        profileImage,
      } = data.data;
      updateData({
        channelName,
        channelDescription,
        bannerImage,
        channelId,
        country: country ?? "WRLD",
        profileImage,
        username,
      });
      setProfileFn({
        channelName,
        channelDescription,
        channelId,
        thumbnail: profileImage,
        bannerImage,
        country: country ?? "WRLD",
        username,
      });
    }
  }, [data, isSuccess]);

  console.log("data", data);

  return (
    <Stack
      direction={"row"}
      borderWidth={1}
      borderRadius={"lg"}
      px={2}
      py={2}
      borderColor={"gray.200"}
    >
      {isLoading && (
        <Center w={"full"}>
          <Spinner />
        </Center>
      )}
      {data?.data.channelName && (
        <Avatar name={data.data.channelName} src={data.data.profileImage} />
      )}
      {data?.data.channelName && (
        <Box>
          <Text color={"brand.primary"} fontWeight={"semibold"}>
            {data.data.channelName}
          </Text>
          <Text color={"brand.subtext"} fontSize={"small"}>
            @{username}
          </Text>
        </Box>
      )}
    </Stack>
  );
};

export default AvatarCard;
