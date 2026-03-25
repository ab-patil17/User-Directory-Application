// src/components/user/UserSearch.tsx
import React from "react";
import TextInput from "../ui/Inputs/TextInput";

interface Props {
  search: string;
  setSearch: (val: string) => void;
}

const UserSearch: React.FC<Props> = ({ search, setSearch }) => {
  return (
    <TextInput
      label="Search users"
      value={search}
      onChange={setSearch}
      placeholder="Search by name or email"
    />
  );
};

export default UserSearch;