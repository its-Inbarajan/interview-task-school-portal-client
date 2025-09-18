import React from "react";
import type { AuthInitialState } from "../@types/type";

const initialState: AuthInitialState = {
  loading: false,
  user: null,
  setUser: () => {},
  setLoading: () => {},
};

export const AuthContext = React.createContext<AuthInitialState>(initialState);

export const useAuth = () => {
  const auth = React.use(AuthContext);

  if (!auth) {
    throw new Error("Auth Context must be used inside the auth provider.");
  }

  return auth;
};
