import { Routes, Route } from 'react-router-dom';
import Products from '../components/products/Products';
import CartDetails  from '../components/cart/CartDetails';
import ProductDetails from '../components/products/ProductDetails';
import Home from '../components/Home';
import Profile from '../pages/Profile';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../components/layout/NotFound';
import ProtectedRoute from '../routes/ProtectedRoute';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />

            <Route path="/productDetails/:id" element={<ProductDetails />} />

            <Route path="/cartDetails" element={<ProtectedRoute><CartDetails /></ProtectedRoute>} />

            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
