import React from "react";
import { AuthContext } from "../context/auth-context";
import type { AuthInitialState, IUserCredentials } from "../@types/type";

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = React.useState<IUserCredentials | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const value: AuthInitialState = {
    user,
    checkAccess: !!user,
    loading,
    setUser,
    setLoading,
  };
  return <AuthContext.Provider value={value}>{children};</AuthContext.Provider>;
};
