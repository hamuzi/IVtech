import { createContext, useContext, useEffect, useState } from "react";

import { getUserInfo, login as loginRequest } from "../services/authService";
import {
  clearStoredSession,
  getStoredToken,
  getStoredUser,
  storeSession,
} from "../utils/authStorage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    const storedToken = getStoredToken();
    const storedUser = getStoredUser();

    if (!storedToken) {
      setIsRestoring(false);
      return;
    }

    setToken(storedToken);
    setUser(storedUser);

    getUserInfo()
      .then((validatedUser) => {
        setUser(validatedUser);
        storeSession(storedToken, validatedUser);
      })
      .catch(() => {
        clearStoredSession();
        setToken(null);
        setUser(null);
      })
      .finally(() => {
        setIsRestoring(false);
      });
  }, []);

  async function login(credentials) {
    const session = await loginRequest(credentials);

    setToken(session.token);
    setUser(session.user);
    storeSession(session.token, session.user);

    return session;
  }

  function logout() {
    clearStoredSession();
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(token),
        isRestoring,
        login,
        logout,
        token,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
