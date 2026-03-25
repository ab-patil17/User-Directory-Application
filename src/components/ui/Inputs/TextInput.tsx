// src/components/ui/TextInput.tsx
import React from "react";
import { TextField } from "@mui/material";

interface Props {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

const TextInput: React.FC<Props> = ({ label, value, onChange, placeholder }) => {
  return (
    <TextField
      fullWidth
      label={label}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      size="small"
      variant="outlined"
    />
  );
};

export default TextInput;