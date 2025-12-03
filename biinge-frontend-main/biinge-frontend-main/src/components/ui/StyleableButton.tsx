import { Button, ButtonProps } from "@chakra-ui/react";
import React from "react";

const StyleableButton = (props: ButtonProps) => {
  return (
    <Button
      size={["sm", "md"]}
      {...props}
      bg={props.bg ?? "brand.primary"}
      color={props.color ?? "brand.btnPrimaryText"}
    />
  );
};

export default StyleableButton;
