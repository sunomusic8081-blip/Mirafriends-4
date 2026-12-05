import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './mf-api.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    api('/auth/me').then((data)=>setUser(data.user)).catch(()=>setUser(null)).finally(()=>setLoading(false));
  },[]);
  const login = async (login,password) => {
    const data = await api('/auth/login',{method:'POST',body:{login,password}});
    setUser(data.user);
    return data.user;
  };
  const register = async (payload) => {
    const data = await api('/auth/register',{method:'POST',body:payload});
    setUser(data.user);
    return data.user;
  };
  const logout = async () => {
    try { await api('/auth/logout',{method:'POST'}); } finally { setUser(null); }
  };
  const refresh = async () => { const data=await api('/auth/me'); setUser(data.user); return data.user; };
  return <AuthContext.Provider value={{user,setUser,loading,login,register,logout,refresh}}>{children}</AuthContext.Provider>;
}
export function useAuth(){ return useContext(AuthContext); }
