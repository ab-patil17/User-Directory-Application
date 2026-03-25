// src/components/user/AddUserForm.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../../types";
import type { UserFormValues } from "../../types";
import { useFormValidation } from "../../hooks/useFormValidation";
import { validateUserForm } from "../../validations/user.validation";
import { usersData } from "../../data/users";

import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  Paper,
} from "@mui/material";

const initialValues: UserFormValues = {
  name: "",
  email: "",
  role: "Admin",
  status: "Active",
  language: "",
};

const AddUserForm: React.FC = () => {
  const navigate = useNavigate();

  const handleAddUser = (values: UserFormValues) => {
  const stored = localStorage.getItem("users");

  const existingUsers: User[] = stored
    ? JSON.parse(stored)
    : usersData;

  const newUser: User = {
    id: Date.now(),
    ...values,
  };

  localStorage.setItem("users", JSON.stringify([...existingUsers, newUser]));

  navigate("/users");
};

  const { values, errors, handleChange, handleSubmit } =
    useFormValidation(initialValues, validateUserForm, handleAddUser);

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 700,
        mx: "auto",
        p: 4,
        borderRadius: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold" mb={3}>
        User Registration Form
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {/* Name */}
        <TextField
          label="Full Name"
          name="name"
          value={values.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
        />

        {/* Email */}
        <TextField
          label="Email"
          name="email"
          value={values.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          fullWidth
        />

        {/* Role */}
        <TextField
          select
          label="Role"
          name="role"
          value={values.role}
          onChange={handleChange}
          fullWidth
        >
          <MenuItem value="Admin">Admin</MenuItem>
          <MenuItem value="Editor">Editor</MenuItem>
          <MenuItem value="Viewer">Viewer</MenuItem>
        </TextField>

        {/* Status */}
        <TextField
          select
          label="Status"
          name="status"
          value={values.status}
          onChange={handleChange}
          fullWidth
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField>

        {/* Language */}
        <TextField
          label="Preferred Language"
          name="language"
          value={values.language}
          onChange={handleChange}
          error={!!errors.language}
          helperText={errors.language}
          fullWidth
          sx={{ gridColumn: { md: "span 2" } }}
        />

        {/* Buttons */}
        <Box
          sx={{
            gridColumn: { md: "span 2" },
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            mt: 2,
          }}
        >
          <Button variant="outlined" onClick={() => navigate("/")}>
            Cancel
          </Button>

          <Button type="submit" variant="contained">
            Add User
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default AddUserForm;