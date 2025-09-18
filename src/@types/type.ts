import type React from "react";

export interface IUserCredentials {
  token: string;
  userId: string;
  role: "teacher" | "student";
}

export interface AuthInitialState {
  user: IUserCredentials | null;
  checkAccess?: boolean;
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<IUserCredentials | null>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export type userType = {
  name?: string;
  role?: "teacher" | "student" | "";
  email: string;
  password: string;
};
