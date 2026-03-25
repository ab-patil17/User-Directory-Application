// src/validations/user.validation.ts
import type { UserFormValues } from "../types";

type ValidationErrors = Partial<Record<keyof UserFormValues, string>>;

export const validateUserForm = (values: UserFormValues): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } 
  else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Invalid email format";
  }

  if (!values.language.trim()) {
    errors.language = "Language is required";
  }

  return errors;
};