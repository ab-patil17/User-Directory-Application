// src/pages/AddUserPage.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import AddUserForm from "../components/user/AddUserForm";
import Card from "../components/ui/Card";

import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";

const AddUserPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fa",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="md">
        
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Want to add a new user?
          </Typography>

          <Button variant="outlined" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </Box>

        {/* Form Card */}
        <Card>
          <AddUserForm />
        </Card>

      </Container>
    </Box>
  );
};

export default AddUserPage;