import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(e) {
    e.preventDefault();

    const ok = await login(email, password);
    if (ok) navigate('/');
  }

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        تسجيل الدخول
      </Typography>
      <form onSubmit={handleLogin}>
        <TextField
          label="البريد الإلكتروني"
          fullWidth
          sx={{ mb: 2 }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="كلمة السر"
          type="password"
          fullWidth
          sx={{ mb: 2 }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit" variant="contained" fullWidth>
          تسجيل الدخول
        </Button>
        <Typography sx={{ mt: 2 }}>
          ليس لديك حساب؟
          <Link to="/register">إنشاء حساب</Link>
        </Typography>
      </form>
    </Box>
  );
}
