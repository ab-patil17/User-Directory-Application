import React from "react";
import { Paper, Box, Typography } from "@mui/material";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  width?: string | number;
  padding?: number;
  elevation?: number;
  center?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  title,
  width = "100%",
  padding = 2,
  elevation = 2,
  center = false,
}) => {
  return (
    <Paper
      elevation={elevation}
      sx={{
        width,
        borderRadius: 3,
        background: "linear-gradient(135deg, #ffffff 0%, #f5f9ff 100%)",
        border: "1px solid #e3f2fd",
      }}
    >
      <Box p={padding}>
        {title && (
          <Typography
            variant="h6"
            fontWeight="bold"
            mb={2}
            textAlign={center ? "center" : "left"}
          >
            {title}
          </Typography>
        )}

        {children}
      </Box>
    </Paper>
  );
};

export default Card;