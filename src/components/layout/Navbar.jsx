import {
  AppBar,
  Toolbar,
  Typography,
  Switch,
  Button,
  IconButton,
} from '@mui/material';
import { useTheme } from '../../contexts/ThemeContext';
import { Link } from 'react-router-dom';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import Badge from '@mui/material/Badge';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext'; // 🔥 مهم

export default function Navbar() {
  const { toggleMode, mode } = useTheme();
  const { cart } = useCart();
  const { user, isAuthenticated, logout } = useAuth(); // 🔥 مهم

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <AppBar position="static" sx={{ mb: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{ color: '#fff', textDecoration: 'none' }}
        >
          My React App
        </Typography>

        <div>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/products">
            Products
          </Button>

          {/* سلة التسوق */}
          <IconButton component={Link} to="/cartDetails">
            <Badge badgeContent={totalQty} color="success">
              <LocalGroceryStoreIcon />
            </Badge>
          </IconButton>

          {/* 🔥 جزء Authentication */}
          {!isAuthenticated ? (
            <>
              <Button color="inherit" component={Link} to="/login">
                Login
              </Button>
              <Button color="inherit" component={Link} to="/register">
                Register
              </Button>
            </>
          ) : (
            <>
              <Typography sx={{ mx: 2, display: 'inline-block' }}>
                👋 {user?.name}
              </Typography>

              <Button color="inherit" onClick={logout}>
                Logout
              </Button>
            </>
          )}

          {/* وضع النهار والليل */}
          {mode === 'light' ? (
            <LightModeIcon sx={{ color: '#ffeb3b', verticalAlign: 'middle' }} />
          ) : (
            <DarkModeIcon sx={{ color: '#90caf9', verticalAlign: 'middle' }} />
          )}
          <Switch
            checked={mode === 'dark'}
            onChange={toggleMode}
            color="default"
          />
        </div>
      </Toolbar>
    </AppBar>
  );
}
