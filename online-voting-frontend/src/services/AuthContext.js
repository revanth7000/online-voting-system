import { createContext, useContext, useMemo, useState } from "react";
import {
  clearCurrentUser,
  getCurrentUser,
  getRegisteredUsers,
  saveRegisteredUser,
  setCurrentUser,
} from "./storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());

  const login = (authUser) => {
    setCurrentUser(authUser);
    setUser(authUser);
  };

  const logout = () => {
    clearCurrentUser();
    setUser(null);
  };

  const rememberRegisteredUser = (registeredUser) => {
    saveRegisteredUser(registeredUser);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role?.toUpperCase() === "ADMIN",
      registeredUsers: getRegisteredUsers(),
      login,
      logout,
      rememberRegisteredUser,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
