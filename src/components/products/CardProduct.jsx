import { useState } from 'react';
import ProductFormModal from '../ui/ProductFormModal';
import {
  Rating,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
  CardActionArea,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';

export default function CardProduct({
  id,
  image,
  title,
  price,
  rating,
  description = 'merhaba',
  category,
  HandleRemoveProduct,
  HandleUpdateProduct,
}) {
  const { dispatch } = useCart();
  const Toast = useToast();
  // 🔵 التحكم بفتح وغلق المودال
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // 🔵 بيانات المنتج الحالية
  const product = { id, image, title, price, description, category };

  // 🔵 استقبال التعديلات من EditProductModal
  const handleSubmit = (updatedData) => {
    HandleUpdateProduct(id, updatedData);
  };

  return (
    <>
      {/* 🔵 مودال التعديل */}
      <ProductFormModal
        open={open}
        handleClose={handleClose}
        product={product}
        onSubmit={handleSubmit}
      />

      <Card
        sx={{
          width: 345,
          bgcolor: 'background.paper',
          boxShadow: 3,
          height: 450,
        }}
      >
        <CardActionArea component={Link} to={'/productDetails/' + id}>
          <CardMedia
            component="img"
            height="200"
            image={image}
            alt={title}
            sx={{ objectFit: 'contain', p: 2 }}
          />
          <CardContent>
            <Typography gutterBottom variant="h6" noWrap>
              {title}
            </Typography>
            <Typography>
              <Rating
                value={rating?.rate || 0}
                precision={0.5}
                readOnly
                emptyIcon={
                  <StarIcon style={{ opacity: 0.4 }} fontSize="inherit" />
                }
              />
            </Typography>
            <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
              ({rating?.count || 0} reviews)
            </Typography>
            <Typography variant="h6" color="primary">
              ${price}
            </Typography>
          </CardContent>
        </CardActionArea>

        <CardActions sx={{ justifyContent: 'space-around', p: 2, mb: 2 }}>
          <Button
            variant="contained"
            onClick={() => {
              dispatch({
                type: 'ADD_TO_CART',
                payload: { id, title, price, image },
              });
              Toast.showHideToast('تمت اضافة المنتج الى السلة ', 'success');
            }}
          >
            <ShoppingCartCheckoutIcon />
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={(e) => {
              e.stopPropagation();
              HandleRemoveProduct(id);
              Toast.showHideToast('تمت حذف المنتج   ', 'success');
            }}
          >
            <DeleteIcon />
          </Button>

          <Button
            variant="outlined"
            color="secondary"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen(); // 🔵 فتح المودال
            }}
          >
            <EditIcon />
          </Button>
        </CardActions>
      </Card>
    </>
  );
}
