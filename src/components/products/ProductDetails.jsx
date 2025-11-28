import {
    Box,
    Grid,
    Typography,
    Button,
    Card,
    CardContent,
    CardActions,
    CardMedia,
    Rating,
    CircularProgress,
} from '@mui/material';
import WestIcon from '@mui/icons-material/West';
import IconButton from '@mui/material/IconButton';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import RelatedProducts from './RelatedProducts';
// import { useEffect, useState } from "react";
import StarIcon from '@mui/icons-material/Star';
import useFetch from '../../hooks/useFetch';
import { useParams } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';

export default function ProductDetails() {
    const Toast = useToast();
    const { dispatch } = useCart();
    const { id } = useParams();
    const { data, loading, error } = useFetch(
        `https://fakestoreapi.com/products/${id}`
    );
    if (loading)
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '70vh',
                }}
            >
                <CircularProgress size={60} />
            </Box>
        );

    if (error)
        return (
            <Typography variant="h6" align="center" color="error">
                ❌ Error: {error}
            </Typography>
        );

    const {
        title = '',
        category = '',
        price = 0,
        description = '',
        image = '',
        rating = {},
    } = data || {};

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
        >
            <IconButton
                component={Link}
                to="/products"
                sx={{
                    float: 'left',
                    mb: 2,
                    color: 'primary.main',
                    '&:hover': { transform: 'translateX(-4px)' },
                    transition: '0.2s',
                }}
            >
                <WestIcon />
            </IconButton>
            <Card
                sx={{
                    maxWidth: '95%',
                    mx: 'auto',
                    my: { xs: 2, md: 5 },
                    p: { xs: 3, md: 5 },
                    borderRadius: 4,
                    background: (theme) =>
                        theme.palette.mode === 'light'
                            ? 'linear-gradient(135deg, #fafafa, #f0f4ff)'
                            : 'linear-gradient(135deg, #1e1e1e, #121212)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                }}
            >
                <Grid
                    container
                    spacing={4}
                    sx={{
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: { xs: 'center', md: 'left' },
                    }}
                >
                    {/* قسم الصورة */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box sx={{ p: 3, textAlign: 'center' }}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                            >
                                <CardMedia
                                    component="img"
                                    image={image || 'https://placehold.co/200x300?text=No+Image'}
                                    alt={title}
                                    sx={{
                                        height: 420,
                                        width: 300,
                                        objectFit: 'contain',
                                        borderRadius: 3,
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        '&:hover': {
                                            transform: 'scale(1.06) rotate(1deg)',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                                        },
                                        mx: 'auto',
                                    }}
                                />
                            </motion.div>
                        </Box>
                    </Grid>

                    {/* قسم التفاصيل */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            <CardContent>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                                    {title}
                                </Typography>

                                <Typography
                                    variant="subtitle1"
                                    color="text.secondary"
                                    sx={{ mb: 2, fontStyle: 'italic' }}
                                >
                                    Category: {category}
                                </Typography>

                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <Rating
                                        value={rating?.rate || 0}
                                        precision={0.5}
                                        readOnly
                                        emptyIcon={
                                            <StarIcon style={{ opacity: 0.4 }} fontSize="inherit" />
                                        }
                                    />
                                    <Typography
                                        variant="body2"
                                        sx={{ ml: 1, color: 'text.secondary' }}
                                    >
                                        ({rating?.count || 0} reviews)
                                    </Typography>
                                </Box>

                                <Typography
                                    variant="body1"
                                    color="text.primary"
                                    sx={{ lineHeight: 1.8, mb: 3 }}
                                >
                                    {description}
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 'bold',
                                        color: 'success.main',
                                        mb: 3,
                                        textShadow: '1px 1px 5px rgba(0,0,0,0.1)',
                                    }}
                                >
                                    💲{price.toFixed(2)}
                                </Typography>

                                <CardActions>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.9 }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                                    >
                                        <Button
                                            onClick={() => {
                                                dispatch({
                                                    type: 'ADD_TO_CART',
                                                    payload: { id, title, price, image },
                                                });
                                            }}
                                            variant="contained"
                                            color="primary"
                                            size="large"
                                            sx={{
                                                borderRadius: 3,
                                                px: 4,
                                                textTransform: 'none',
                                                fontWeight: 'bold',
                                                '&:hover': { backgroundColor: 'primary.dark' },
                                            }}
                                        >
                                            🛒 Add to Cart
                                        </Button>
                                    </motion.div>

                                    <motion.div whileTap={{ scale: 0.95 }}>
                                        <Button
                                            variant="outlined"
                                            color="secondary"
                                            size="large"
                                            sx={{
                                                borderRadius: 3,
                                                px: 4,
                                                textTransform: 'none',
                                                fontWeight: 'bold',
                                                ml: 2,
                                                '&:hover': {
                                                    backgroundColor: 'secondary.light',
                                                    color: '#fff',
                                                },
                                            }}
                                        >
                                            💳 Buy Now
                                        </Button>
                                    </motion.div>
                                </CardActions>
                            </CardContent>
                        </motion.div>
                    </Grid>
                </Grid>
            </Card>
            <Box sx={{ mt: 6 }}>
                <Typography
                    variant="h5"
                    sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}
                >
                    🛍️ منتجات مشابهة من نفس الفئة
                </Typography>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <RelatedProducts category={category} currentId={id} />
                </motion.div>
            </Box>
        </motion.div>
    );
}
