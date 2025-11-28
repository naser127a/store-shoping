import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import axios from 'axios';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const Toast = useToast();

  // ------------------------------------------------
  // 1️⃣ Load token + user from localStorage
  // ------------------------------------------------
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.log(e);
      return null;
    }
  });

  const isAuthenticated = !!token;

  // ------------------------------------------------
  // 2️⃣ If token exists → set axios Authorization header
  // ------------------------------------------------
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  // ------------------------------------------------
  // 3️⃣ Load user after page refresh
  // ------------------------------------------------

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    delete axios.defaults.headers.common['Authorization'];

    Toast.showHideToast('تم تسجيل الخروج', 'success');
  }, [Toast]);

  useEffect(() => {
    async function loadUser() {
      if (!token) return;

      try {
        const res = await axios.get('http://localhost:8000/api/user');
        setUser(res.data);
        localStorage.setItem('user', JSON.stringify(res.data));
      } catch (error) {
        console.log(error);
        logout();
      }
    }

    loadUser();
  }, [token, logout]);

  // ------------------------------------------------
  // 4️⃣ LOGIN
  // ------------------------------------------------
  async function login(email, password) {
    try {
      const res = await axios.post('http://localhost:8000/api/login', {
        email,
        password,
      });

      const { token, user } = res.data;
      console.log('LOGIN RESPONSE:', res.data);

      // Save
      setToken(token);
      setUser(user);

      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      Toast.showHideToast('تم تسجيل الدخول بنجاح', 'success');

      return true;
    } catch (error) {
      console.log(error);
      Toast.showHideToast('خطأ في البريد أو كلمة المرور', 'error');
      return false;
    }
  }

  // ------------------------------------------------
  // 5️⃣ REGISTER
  // ------------------------------------------------
  async function register(name, email, password) {
    let confirmPassword = password;
    try {
      await axios.post('http://localhost:8000/api/register', {
        name,
        email,
        password,
        password_confirmation: confirmPassword,
      });

      Toast.showHideToast('تم إنشاء الحساب بنجاح', 'success');
      return true;
    } catch (error) {
      console.log(error);
      Toast.showHideToast('فشل إنشاء الحساب', 'error');
      return false;
    }
  }

  // ------------------------------------------------
  // 6️⃣ LOGOUT
  // ------------------------------------------------

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
