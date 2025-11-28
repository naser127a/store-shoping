import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Avatar,
  Button,
  TextField,
  Typography,
  Skeleton,
} from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import axios from 'axios';

export default function Profile() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const { user } = useAuth();
  const Toast = useToast();
  const onSubmit = async (data) => {
    try {
      const res = await axios.put(
        'http://localhost:8000/api/profile/update',
        data
      );

      Toast.showHideToast('تم تحديث الحساب بنجاح', 'success');

      console.log('Updated:', res.data);
    } catch (error) {
      console.log(error);
      Toast.showHideToast('حدث خطأ أثناء التحديث', 'error');
    }
  };

  useEffect(() => {
    if (!user) return;

    reset({
      name: user.name || '',
      lName: user.lName || '',
      email: user.email || '',
      work: user.work || '',
      adres: user.adres || '',
      tel: user.tel || '',
    });

    if (user.image) {
      setImagePreview('http://localhost:8000/storage/' + user.image);
    }

    setLoading(false);
  }, [user]);

  const [imagePreview, setImagePreview] = useState('https://placehold.co/200');
  const [loading, setLoading] = useState(true);

  // محاكاة تحميل 2 ثانية
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImagePreview(imageURL);
    }
  };

  return (
    <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
      <Card
        sx={{
          width: '100%',
          maxWidth: 900,
          borderRadius: 4,
          boxShadow: 4,
          borderLeft: '60px solid #FFC297',
        }}
      >
        <CardContent>
          <Grid container spacing={4}>
            {/* الصورة + زر التغيير */}
            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {loading ? (
                <Skeleton
                  variant="circular"
                  width={150}
                  height={150}
                  sx={{ mb: 2 }}
                />
              ) : (
                <Avatar
                  src={imagePreview}
                  sx={{
                    width: 150,
                    height: 150,
                    mb: 2,
                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                    transition: '0.3s',
                    '&:hover': { transform: 'scale(1.05)' },
                  }}
                />
              )}

              {loading ? (
                <Skeleton variant="rounded" width={120} height={40} />
              ) : (
                <Button variant="contained" component="label" sx={{ mt: 1 }}>
                  تغيير الصورة
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </Button>
              )}
            </Grid>

            {/* الفورم */}
            <Grid size={{ xs: 12, md: 8 }}>
              {loading ? (
                <>
                  <Skeleton height={50} sx={{ mb: 2 }} />
                  <Skeleton height={50} sx={{ mb: 2 }} />
                  <Skeleton height={50} sx={{ mb: 2 }} />
                  <Skeleton height={50} sx={{ mb: 2 }} />
                  <Skeleton height={55} sx={{ mb: 2 }} />
                </>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="الاسم"
                        {...register('name', { required: 'الاسم مطلوب' })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="الكنية"
                        {...register('lName', { required: 'الكنية مطلوبة' })}
                        error={!!errors.lName}
                        helperText={errors.lName?.message}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="email"
                        {...register('email', {
                          required:
                            'البريد الالكتروني يجب عليك كتابته بشكل صحيح',
                        })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="العمل"
                        {...register('work')}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="العنوان"
                        {...register('adres')}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="Tel" {...register('tel')} />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{
                          py: 1.5,
                          fontSize: 16,
                          color: '#fff',
                          background: '#FF7008 !important',
                          '&:hover': {
                            borderColor: '#FF7008',
                          },
                        }}
                      >
                        حفظ البيانات
                      </Button>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Button
                        type="reset"
                        variant="outlined"
                        fullWidth
                        sx={{
                          py: 1.5,
                          fontSize: 16,
                          color: '#FF7008',
                          '&:hover': {
                            color: '#FF7008 !important',
                            borderColor: '#FF7008',
                          },
                        }}
                      >
                        الغاء
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              )}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
