import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [tokens, setTokens] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('blogTokens');
    if (stored) {
      setTokens(JSON.parse(stored));
      setUser({ username: 'Author' }); 
    }
  }, []);

  const login = async (username, password) => {
    const res = await fetch('http://127.0.0.1:8000/api/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.ok) {
      setTokens(data);
      localStorage.setItem('blogTokens', JSON.stringify(data));
      setUser({ username });
      return true;
    }
    return false;
  };

  const logout = () => {
    setTokens(null);
    setUser(null);
    localStorage.removeItem('blogTokens');
  };

  return (
    <AuthContext.Provider value={{ user, tokens, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
