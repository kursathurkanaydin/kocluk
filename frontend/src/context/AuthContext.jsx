import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const userId = localStorage.getItem('userId');
    const email = localStorage.getItem('email');

    if (token && role && userId) {
      setUser({ token, role, userId, email });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await AuthService.login(email, password);
    localStorage.setItem('email', email);
    setUser({
      token: response.token,
      role: response.role,
      userId: response.userId,
      email: email,
    });
    return response;
  };

  const register = async (registerData) => {
    const response = await AuthService.register(registerData);
    return response;
  };

  const logout = () => {
    AuthService.logout();
    localStorage.removeItem('email');
    setUser(null);
    navigate('/login');
  };

  const isAuthenticated = () => {
    return !!user?.token;
  };

  const isStudent = () => {
    return user?.role === 'STUDENT';
  };

  const isCoach = () => {
    return user?.role === 'COACH';
  };

  const isAdmin = () => {
    return user?.role === 'ADMIN';
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated,
    isStudent,
    isCoach,
    isAdmin,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
