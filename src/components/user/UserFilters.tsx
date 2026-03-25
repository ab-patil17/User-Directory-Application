// src/components/user/UserFilters.tsx
import React from "react";
import Dropdown from "../ui/Dropdown";
import { Box } from "@mui/material";

interface Props {
  roleFilter: string;
  statusFilter: string;
  setRoleFilter: (val: string) => void;
  setStatusFilter: (val: string) => void;
}

const UserFilters: React.FC<Props> = ({
  roleFilter,
  statusFilter,
  setRoleFilter,
  setStatusFilter,
}) => {
  return (
    <Box display="flex" gap={2} flexDirection={{ xs: "column", md: "row" }}>
      <Dropdown
        label="Role"
        value={roleFilter}
        onChange={setRoleFilter}
        options={[
          { label: "All Roles", value: "" },
          { label: "Admin", value: "Admin" },
          { label: "Editor", value: "Editor" },
          { label: "Viewer", value: "Viewer" },
        ]}
      />

      <Dropdown
        label="Status"
        value={statusFilter}
        onChange={setStatusFilter}
        options={[
          { label: "All Status", value: "" },
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
        ]}
      />
    </Box>
  );
};

export default UserFilters;