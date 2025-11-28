// ProductFormModal.jsx
import { Modal, Box, TextField, Button, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useToast } from '../../contexts/ToastContext';

export default function ProductFormModal({
  open,
  handleClose,
  product,
  mode,
  onSubmit,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const Toast = useToast();

  // تعبئة الحقول عند التعديل
  useEffect(() => {
    if (open) {
      reset(product || {}); // في حالة الإضافة يكون فارغ
    }
  }, [open, product, reset]);

  const submitForm = (data) => {
    if (mode === 'edit') {
      // دمج التعديلات مع المنتج القديم
      onSubmit({ ...product, ...data });
      Toast.showHideToast('   تم تعديل  بنجاح  ', 'success');
    } else {
      // إضافة منتج جديد
      onSubmit(data);
      Toast.showHideToast(' تم اضافة منتج جديد ', 'success');
    }

    handleClose();
    reset();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          width: 400,
          p: 4,
          mx: 'auto',
          mt: '10%',
          bgcolor: 'background.paper',
          borderRadius: 3,
          boxShadow: 4,
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
          {mode === 'edit' ? 'تعديل المنتج ✏️' : 'إضافة منتج جديد ➕'}
        </Typography>

        <form onSubmit={handleSubmit(submitForm)}>
          <TextField
            label="اسم المنتج"
            fullWidth
            sx={{ mb: 2 }}
            {...register('title', { required: 'اسم المنتج مطلوب' })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextField
            label="السعر"
            fullWidth
            type="number"
            sx={{ mb: 2 }}
            {...register('price', {
              required: 'السعر مطلوب',
              min: { value: 1, message: 'السعر يجب أن يكون أكبر من 1' },
            })}
            error={!!errors.price}
            helperText={errors.price?.message}
          />

          <TextField
            label="الفئة"
            fullWidth
            sx={{ mb: 2 }}
            {...register('category')}
          />

          <TextField
            label="رابط الصورة"
            fullWidth
            sx={{ mb: 2 }}
            {...register('image')}
          />

          <Button variant="contained" color="success" type="submit" fullWidth>
            {mode === 'edit' ? 'حفظ التعديلات' : 'إضافة المنتج'}
          </Button>
        </form>
      </Box>
    </Modal>
  );
}
