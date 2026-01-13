'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();



  const checkAuth = async () => {
    const token = Cookies.get('token');
    if (token) {
      try {
        const res = await fetch('/api/auth/verify', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          Cookies.remove('token');
        }
      } catch (error) {
        console.error('Error verificando auth:', error);
        Cookies.remove('token');
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    (async () => {
      await checkAuth();
    })();
  }, []);//al cargase mira si el usuario tiene cookie de token y si es valida


  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (res.ok) {
        const data = await res.json();
        Cookies.set('token', data.token, { expires: 7 });
        setUser(data.user);
        return { success: true };
      } else {
        const error = await res.json();
        return { success: false, error: error.error || 'Error al iniciar sesión' };
      }
    } catch (error) {
      return { success: false, error: 'Error de conexión' };
    }
  };

  const register = async (nombre, email, password) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
        
      });
      
      if (res.ok) {
        const data = await res.json();
        Cookies.set('token', data.token, { expires: 7 });
        setUser(data.user);
        console.log(data.user);
        
        return { success: true };
      } else {
        const error = await res.json();
        return { success: false, error: error.error || 'Error al registrarse' };
      }
    } catch (error) {
      console.log('ERRORRRRRR', error);
      return { success: false, error: 'Error de conexión' };
    }
  };

  const logout = () => {
    Cookies.remove('token');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};