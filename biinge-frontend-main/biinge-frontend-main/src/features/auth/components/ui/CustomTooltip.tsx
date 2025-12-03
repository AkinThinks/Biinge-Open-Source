import { Box, Tag, Tooltip } from "@chakra-ui/react";
import React from "react";

type CustomCardProps = {
  children: React.ReactNode;
};

const CustomCard = React.forwardRef(
  (
    { children, ...rest }: CustomCardProps,
    ref: React.LegacyRef<HTMLSpanElement>
  ) => (
    <Box p="1">
      <Tag ref={ref} {...rest} bg={"none"}>
        {children}
      </Tag>
    </Box>
  )
);

export const CustomToolTip = ({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) => (
  <Tooltip label={label} fontSize={"md"} placement="top-start" hasArrow>
    <CustomCard>{children}</CustomCard>
  </Tooltip>
);

CustomToolTip.displayName = "CustomToolTip"; // Set the display name
CustomCard.displayName = "CustomCard";
