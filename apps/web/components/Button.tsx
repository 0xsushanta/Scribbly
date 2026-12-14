import React from "react";
import { Button as UiButton } from "@ui-sdk/react/button";

type ButtonProps = React.ComponentProps<typeof UiButton> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <UiButton
      className={`app-button app-button--${variant} app-button--${size} ${className}`}
      {...props}
    />
  );
}
