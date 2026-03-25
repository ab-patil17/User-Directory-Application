// src/types/user.types.ts

export type UserRole = "Admin" | "Editor" | "Viewer";

export type UserStatus = "Active" | "Inactive";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  language: string;
}

export type UserFormValues = Omit<User, "id">;