// src/components/user/UserCard.tsx
import React from "react";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import type { User } from "../../types/user.types";

interface Props {
  user: User;
  onClick: () => void;
}

const UserCard: React.FC<Props> = ({ user, onClick }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        borderRadius: 3,
        cursor: "pointer",
        transition: "0.25s",
        boxShadow: 2,
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          {user.name}
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={2}>
          {user.email}
        </Typography>

        <Box display="flex" justifyContent="space-between">
          <Chip
            label={user.role}
            color="primary"
            size="small"
          />

          <Chip
            label={user.status}
            color={user.status === "Active" ? "success" : "default"}
            size="small"
          />
        </Box>

        <Typography variant="body2" mt={2}>
          Language: {user.language}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default UserCard;