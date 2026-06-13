import React, { createContext, useContext, useMemo, useState } from 'react';
import { clearSession, getToken, getUser, saveSession } from '../../services/auth.service';
import { loginRequest } from '../../services/api.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getToken());
  const [usuario, setUsuario] = useState(getUser());

  const login = async (credentials) => {
    const { data } = await loginRequest(credentials);
    // Ajuste para coincidir con la respuesta del backend { accessToken, usuario }
    const sessionData = { 
      token: data.accessToken || data.token, 
      usuario: data.usuario 
    };
    saveSession(sessionData);
    setToken(sessionData.token);
    setUsuario(sessionData.usuario);
    return sessionData.usuario;
  };

  const logout = () => {
    clearSession();
    setToken(null);
    setUsuario(null);
  };

  const value = useMemo(
    () => ({
      token,
      usuario,
      rol: usuario?.rol,
      isAuthenticated: Boolean(token),
      login,
      logout
    }),
    [token, usuario]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
