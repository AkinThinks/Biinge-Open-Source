import { Stack, StackProps } from "@chakra-ui/react";

export const RowStack = (props: StackProps) => {
  return <Stack alignItems="center" {...props} direction="row" />;
};
