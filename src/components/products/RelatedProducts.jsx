import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Rating,
  Box,
  CircularProgress,
} from '@mui/material';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Slider from 'react-slick';

export default function RelatedProducts({ category, currentId }) {
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!category) return;
    fetch(`https://fakestoreapi.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data
          .filter((item) => item.id !== Number(currentId))
          .slice(0, 8); // نعرض 8 منتجات فقط
        setRelated(filtered);
      })
      .catch((err) => console.error('❌ Error fetching related products:', err))
      .finally(() => setLoading(false));
  }, [category, currentId]);

  if (loading)
    return (
      <Typography align="center" sx={{ mt: 3 }}>
        <CircularProgress />
      </Typography>
    );

  if (!related.length)
    return (
      <Typography align="center" sx={{ mt: 3 }}>
        لا توجد منتجات مشابهة 😅
      </Typography>
    );

  // إعدادات السلايدر
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1100, settings: { slidesToShow: 3 } },
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Box sx={{ p: 3, mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
        🛒 منتجات مشابهة
      </Typography>
      <Slider {...settings}>
        {related.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card
              sx={{
                p: 2,
                borderRadius: 3,
                mx: 1,
                backgroundColor: (theme) => theme.palette.background.paper,
                color: (theme) => theme.palette.text.primary,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                height: '100%',
              }}
            >
              <CardMedia
                component="img"
                height="160"
                image={item.image}
                alt={item.title}
                sx={{ objectFit: 'contain', mb: 1 }}
              />
              <CardContent>
                <Typography noWrap variant="subtitle1" fontWeight="bold">
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  💲{item.price}
                </Typography>
                <Rating
                  name="read-only"
                  value={item.rating?.rate || 0}
                  readOnly
                  precision={0.5}
                  size="small"
                  sx={{ mt: 1 }}
                />
              </CardContent>
              <CardActions sx={{ justifyContent: 'center' }}>
                <Button
                  component={Link}
                  to={`/productDetails/${item.id}`}
                  size="small"
                  variant="outlined"
                  color="primary"
                >
                  عرض المنتج
                </Button>
              </CardActions>
            </Card>
          </motion.div>
        ))}
      </Slider>
    </Box>
  );
}
