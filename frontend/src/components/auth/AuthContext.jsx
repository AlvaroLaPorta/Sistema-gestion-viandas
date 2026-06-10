import { createContext, useEffect, useState } from 'react';
import { clearToken, getToken, saveToken } from '../../services/auth.service';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getToken());

  useEffect(() => {
    if (token) {
      saveToken(token);
      return;
    }

    clearToken();
  }, [token]);

  const login = (nextToken) => {
    setToken(nextToken);
  };

  const logout = () => {
    setToken(null);
  };

  return <AuthContext.Provider value={{ token, isAuthenticated: Boolean(token), login, logout }}>{children}</AuthContext.Provider>;
}