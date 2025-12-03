import { ButtonProps, Button } from "@chakra-ui/react";
import React from "react";

export const AuthButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    return (
      <Button
        {...props}
        bg={props.bg ?? "brand.primary"}
        color={props.color ?? "brand.btnPrimaryText"}
        ref={ref}
      />
    );
  }
);

AuthButton.displayName = "AuthButton"; // Set the display name
