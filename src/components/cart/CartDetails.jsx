import { useCart } from '../../contexts/CartContext';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
  Box,
  Divider,
  Paper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';

export default function Cart() {
  const { cart, dispatch } = useCart();

  // ⭐ الحسابات الأساسية
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 0 ? 15 : 0; // شحن ثابت
  const discount = subtotal > 100 ? subtotal * 0.1 : 0; // خصم 10%
  const vat = (subtotal - discount) * 0.15; // ضريبة 15%
  const total = subtotal - discount + vat + shipping;

  if (cart.length === 0) {
    return (
      <Typography variant="h5" align="center" sx={{ mt: 5 }}>
        🛒 السلة فارغة
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 3, gap: 4 }}>
      {/* ▬▬▬▬▬▬ قسم المنتجات ▬▬▬▬▬▬ */}
      <Box sx={{ flex: 2 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          🛒 عربة التسوق
        </Typography>

        {cart.map((item) => (
          <Card
            key={item.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 2,
              p: 2,
              bgcolor: 'background.paper',
            }}
          >
            <CardMedia
              component="img"
              image={item.image}
              alt={item.title}
              sx={{ width: 120, height: 120, objectFit: 'contain', mr: 2 }}
            />

            <CardContent sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {item.title}
              </Typography>
              <Typography variant="body1" color="primary">
                ${item.price * item.qty}
              </Typography>
            </CardContent>

            <CardActions>
              <Button
                onClick={() =>
                  dispatch({ type: 'INCREASE_QTY', payload: { id: item.id } })
                }
              >
                <AddIcon />
              </Button>
              <Typography variant="body2" color="text.secondary">
                {item.qty}
              </Typography>
              <Button
                onClick={() =>
                  dispatch({ type: 'DECREASE_QTY', payload: { id: item.id } })
                }
                disabled={item.qty === 1}
              >
                <RemoveIcon />
              </Button>

              <Button
                color="error"
                onClick={() =>
                  dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })
                }
              >
                <DeleteIcon />
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>

      {/* ▬▬▬▬▬▬ قسم الدفع ▬▬▬▬▬▬ */}
      <Paper
        elevation={4}
        sx={{ flex: 1, p: 3, height: 'fit-content', borderRadius: 3 }}
      >
        <Typography variant="h5" sx={{ mb: 2 }}>
          💳 ملخص الطلب
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Typography>Subtotal: ${subtotal.toFixed(2)}</Typography>
          <Typography>Shipping: ${shipping.toFixed(2)}</Typography>
          <Typography>Discount: -${discount.toFixed(2)}</Typography>
          <Typography>VAT (15%): ${vat.toFixed(2)}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h5" sx={{ mb: 2 }}>
          الإجمالي: ${total.toFixed(2)}
        </Typography>

        <Button
          variant="contained"
          fullWidth
          size="large"
          color="success"
          startIcon={<ShoppingCartCheckoutIcon />}
          sx={{ py: 1.5, fontSize: 18 }}
          onClick={() => alert('تم تنفيذ عملية الشراء بنجاح!')}
        >
          Checkout
        </Button>
      </Paper>
    </Box>
  );
}
