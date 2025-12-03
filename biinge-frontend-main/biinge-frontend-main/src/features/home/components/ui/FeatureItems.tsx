import { Box, Container, Flex, Text } from "@chakra-ui/react";
import React from "react";

interface Props {
  index: number;
  setIndex: (index: number) => void;
}

const FeatureItems = ({ index, setIndex }: Props) => {
  return (
    <Box w={"full"} px={[5, 10]}>
      <Flex
        w={"full"}
        gap={2}
        justifyContent={"space-between"}
        alignItems={"center"}
        bg={"#F5F8FA"}
        px={[5, 10]}
        py={5}
        borderRadius={"2xl"}
        flexDirection={["column", "row"]}
      >
        <FeatureCard
          header="Effortless Email List Building"
          description="Own your audience: Direct connection beyond YouTube"
          isActive={index === 0}
          onClick={() => setIndex(0)}
        />
        <FeatureCard
          header="Youtube to Newsletter"
          description="Streamlined process: Video to newsletter to subscriber inbox"
          isActive={index === 1}
          onClick={() => setIndex(1)}
        />
        <FeatureCard
          header="Engage Subscribers; Boost Views"
          description="Drive traffic back to your channel, increasing watch time"
          isActive={index === 2}
          onClick={() => setIndex(2)}
        />
        <FeatureCard
          header="New Monetization Channels"
          description="Unlock premium newsletter subscriptions and sponsorships"
          isActive={index === 3}
          onClick={() => setIndex(3)}
        />
      </Flex>
    </Box>
  );
};

export default FeatureItems;

function FeatureCard({
  header,
  description,
  isActive,
  onClick,
}: {
  header: string;
  description: string;
  isActive?: boolean;
  onClick?: () => void;
}) {
  return (
    <Box
      bg={isActive ? "brand.white" : "none"}
      _hover={{ bg: "brand.white", cursor: "pointer" }}
      w={[350, 400]}
      h={[90, 200]}
      borderRadius={"2xl"}
      px={3}
      onClick={onClick}
    >
      <Container
        display={"flex"}
        flexDir={"column"}
        justifyContent={["center", "space-evenly"]}
        h={"full"}
        py={2}
      >
        <Text
          color={"brand.primary"}
          fontSize={["large", "x-large"]}
          fontWeight={"bold"}
        >
          {header}
        </Text>
        <Text color={"#374A5C"} fontSize={["small", "large"]}>
          {description}
        </Text>
      </Container>
    </Box>
  );
}
