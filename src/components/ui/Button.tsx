// src/components/ui/Button.tsx
import React from "react";
import { Button as MuiButton } from "@mui/material";

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
  variant?: "contained" | "outlined" | "text";
}

const Button: React.FC<Props> = ({
  children,
  onClick,
  type = "button",
  fullWidth = false,
  variant = "contained",
}) => {
  return (
    <MuiButton
      type={type}
      variant={variant}
      fullWidth={fullWidth}
      onClick={onClick}
      sx={{
        borderRadius: "10px",
        textTransform: "none",
        fontWeight: 600,
        padding: "10px 18px",
      }}
    >
      {children}
    </MuiButton>
  );
};

export default Button;