import { Avatar, Box, Flex, HStack, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { MdNotifications } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import { REGISTER_KEY } from "@/constants";

const UserAvatar = () => {
  const [profile, setProfile] = useState<any>(undefined);

  console.log(profile);

  useEffect(() => {
    const sProfile = localStorage.getItem(REGISTER_KEY);
    let parsed = {};
    if (sProfile) {
      parsed = JSON.parse(sProfile);
      setProfile(parsed);
    }
  }, []);
  return (
    <HStack px={3} h={["55px", "65px"]} className="space-x-1">
      <Box>
        <MdNotifications size={25} color="#656565" />
      </Box>
      <Avatar
        name={profile?.channelName ?? "User"}
        src={profile?.profileImage ?? ""}
        w={[10]}
        h={[10]}
      />
      <Flex
        flexDir={"column"}
        justifyContent={"center"}
        alignItems={"flex-start"}
      >
        <Text color={"brand.primary"} fontWeight={"bold"}>
          {profile?.channelName ?? "User"}
        </Text>
        <Text color={"#656565"} fontSize={"small"}>
          @{profile?.username ?? "username"}
        </Text>
      </Flex>
      <Box>
        <FaAngleDown color="#656565" />
      </Box>
    </HStack>
  );
};

export default UserAvatar;
