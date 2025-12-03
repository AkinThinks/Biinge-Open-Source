import { Box, Divider, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import React from "react";
import { useOnboardContext } from "../partials/OnboardContext";
import Image from "next/image";
import { sanitizeString, timeAgo } from "@/utils/function/helper";
import { useGetYoutubeVideos } from "@/services/profile";
import { SiYoutubeshorts } from "react-icons/si";
import Link from "next/link";

const NewsletterBox = () => {
  const { data } = useOnboardContext();

  const { data: short } = useGetYoutubeVideos({ max: 1, duration: "short" });

  return (
    <Box p={3}>
      <Box
        borderRadius={"lg"}
        border={"1px solid #E2E8F0"}
        h={["600px", "1000px"]}
        overflow={"scroll"}
        p={5}
        w={"full"}
        sx={{
          "&::-webkit-scrollbar": {
            width: "8px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#f1f1f1",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#888",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: "#555",
          },
        }}
      >
        {data.sampleNewsletter && data.topmostVideo && (
          <Stack w={"full"}>
            <Heading size={"lg"} my={5}>
              {data.topmostVideo?.snippet.title}
            </Heading>
            <Flex w={"full"} mb={5} justifyContent={"center"}>
              <Link
                href={`https://www.youtube.com/watch?v=${data.topmostVideo.id}`}
              >
                <Image
                  src={data.topmostVideo.snippet.thumbnails.high.url}
                  alt="Newsletter Thumbnail"
                  width={data.topmostVideo.snippet.thumbnails.high.width}
                  height={data.topmostVideo.snippet.thumbnails.high.height}
                  style={{
                    width: "100%",
                    height: "350px",
                    borderRadius: "10px",
                  }}
                />
              </Link>
            </Flex>
          </Stack>
        )}
        <Box
          dangerouslySetInnerHTML={{
            __html: `<div class="prose text-pretty text-xl text-[#41415A]">${sanitizeString(
              data.sampleNewsletter
            )}</div>`,
          }}
        />
        <Divider mt={5} />
        {data.sampleNewsletter && data.topmostVideo && short?.data?.items?.[0] && (
          <Flex
            w={"full"}
            flexDirection={"column"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            <Box my={5}>
              <Stack direction={"row"} w={"full"} justify={"center"} mt={5}>
                <SiYoutubeshorts color="red" size={30} />
                <Heading size={"lg"}>My Latest Shorts</Heading>
              </Stack>
              <Flex
                direction={"column"}
                // w={"full"}
                justifyContent={"center"}
                alignItems={"center"}
                mt={5}
                p={9}
                w={["100%", "350px"]}
                border={"1px"}
                borderColor={"#E3E3E3"}
                borderRadius={"md"}
              >
                <Box
                  w={["full", "300px"]}
                  h={["450px", "450px"]}
                  bg={"black"}
                  display={"flex"}
                  borderRadius={"6px"}
                >
                  <Link
                    href={`https://www.youtube.com/shorts/${short?.data.items[0].id}`}
                  >
                    <Image
                      src={short?.data.items[0].snippet.thumbnails.high.url!}
                      alt="Shorts Thumbnail"
                      width={short?.data.items[0].snippet.thumbnails.high.width}
                      height={
                        short?.data.items[0].snippet.thumbnails.high.height
                      }
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "10px",
                      }}
                    />
                  </Link>
                </Box>
                <Text
                  w={"full"}
                  textAlign={"left"}
                  fontSize={"xl"}
                  mt={3}
                  fontWeight={"semibold"}
                >
                  {short?.data.items[0].snippet.title}
                </Text>
                <Text fontSize={"lg"} w={"full"} textAlign={"left"}>
                  {short?.data.items[0].statistics.viewCount} views •{" "}
                  {timeAgo(short?.data.items[0].snippet.publishedAt!)}
                </Text>
              </Flex>
            </Box>
          </Flex>
        )}
      </Box>
    </Box>
  );
};

export default NewsletterBox;
