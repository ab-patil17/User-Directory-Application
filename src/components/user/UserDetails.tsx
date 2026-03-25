// src/components/user/UserDetails.tsx
import React from "react";
import { Typography, Box, Divider, Chip } from "@mui/material";
import type { User } from "../../types/user.types";

interface Props {
  user: User;
}

const UserDetails: React.FC<Props> = ({ user }) => {
  return (
    <Box>
      <Typography variant="h6" fontWeight="bold" mb={1}>
        {user.name}
      </Typography>

      <Typography color="text.secondary" mb={3}>
        {user.email}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Box display="flex" flexDirection="column" gap={2}>
        <Box>
          <Typography variant="body2" color="text.secondary">
            Role
          </Typography>
          <Chip label={user.role} color="primary" size="small" />
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary">
            Status
          </Typography>
          <Chip
            label={user.status}
            color={user.status === "Active" ? "success" : "default"}
            size="small"
          />
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary">
            Language
          </Typography>
          <Typography fontWeight="medium">{user.language}</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default UserDetails;