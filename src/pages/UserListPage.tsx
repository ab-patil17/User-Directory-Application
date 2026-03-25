// src/pages/UserListPage.tsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/user.types";
import { usersData } from "../data/users";

import UserCard from "../components/user/UserCard";
import UserDetails from "../components/user/UserDetails";
import UserSearch from "../components/user/UserSearch";
import UserFilters from "../components/user/UserFilters";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { Box, Typography } from "@mui/material";


const UserListPage: React.FC = () => {
  const navigate = useNavigate();

  const [users] = useState<User[]>(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : usersData;
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
  return users.filter(user => {
    // SEARCH
    const matchSearch =
      search.trim() === ""
        ? true
        : user.name.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase());

    // ROLE FILTER
    const matchRole =
      roleFilter === "" ? true : user.role === roleFilter;

    // STATUS FILTER
    const matchStatus =
      statusFilter === "" ? true : user.status === statusFilter;

    return matchSearch && matchRole && matchStatus;
  });
}, [users, search, roleFilter, statusFilter]);

  return (
    <Box sx={{ height: "100vh", backgroundColor: "#f5f7fb", display: "flex", flexDirection: "column" }}>

      <Box
        sx={{
          height: "5%",
          minHeight: 60,
          px: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "#fff",
        }}
      >
      <Typography variant="h6" fontWeight="bold">
        User Directory
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/")}
      >
        Back
      </Button>
    </Box>

      <Box
        sx={{
          height: "10%",
          minHeight: 120,
          display: "flex",
          gap: 3,
          px: 3,
          py: 2,
          flexDirection: { xs: "column", md: "row" },
        }}
      >

        <Card title="Search Users">
          <UserSearch search={search} setSearch={setSearch} />
        </Card>

        <Card title="Filters">
          <UserFilters
            roleFilter={roleFilter}
            statusFilter={statusFilter}
            setRoleFilter={setRoleFilter}
            setStatusFilter={setStatusFilter}
          />
        </Card>
      </Box>

      <Box
        sx={{
          height: "85%",
          overflowY: "auto",
          px: 3,
          pb: 3,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              lg: "1fr 1fr 1fr",
            },
            gap: 3,
          }}
        >
          {filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
        </Box>
      </Box>

      {selectedUser && (
  <Box
    sx={{
      position: "fixed",
      top: 0,
      right: 0,
      height: "100vh",
      width: { xs: "100%", md: 380 },
      backgroundColor: "#fff",
      boxShadow: "-4px 0 20px rgba(0,0,0,0.1)",
      p: 3,
      zIndex: 1000,
      overflowY: "auto",
    }}
  >
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mb={3}
    >
      <Typography variant="h6" fontWeight="bold">
        User Details
      </Typography>

      <Button variant="outlined" onClick={() => setSelectedUser(null)}>
        Close
      </Button>
    </Box>

    <UserDetails user={selectedUser} />
  </Box>
)}
    </Box>
  );
};

export default UserListPage;