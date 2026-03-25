// src/components/ui/Dropdown.tsx
import React from "react";
import { TextField, MenuItem } from "@mui/material";

interface Option {
  label: string;
  value: string;
}

interface Props {
  label: string;
  value: string;
  options: Option[];
  onChange: (val: string) => void;
}

const Dropdown: React.FC<Props> = ({ label, value, options, onChange }) => {
  return (
    <TextField
      select
      fullWidth
      size="small"
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map(opt => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default Dropdown;