import { useReducer, useMemo, useEffect, useState } from "react";
import { TextField, Typography, Fab } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Grid from "@mui/material/Grid";
import ProductCard from "./CardProduct";
import useFetch from "../../hooks/useFetch";
import CircularProgress from "@mui/material/CircularProgress";
import Button from "@mui/material/Button";
import ProductFormModal from "../ui/ProductFormModal";
import { useToast } from "../../contexts/ToastContext";
import { motion } from "framer-motion";
import reducer from "../../reducers/CardReducer";


const initialState = { products: [], search: "" };

export default function Products() {
  const [products, dispatch] = useReducer(reducer, initialState);
  const [openModal, setOpenModal] = useState(false);
  const { data, loading, error, refetch } = useFetch("https://fakestoreapi.com/products");
  const Toast = useToast();

  // Load API data
  useEffect(() => {
    if (data.length > 0) {
      dispatch({ type: "SET_PRODUCTS", payload: data });
    }
  }, [data]);

  const filteredProducts = useMemo(() => {
    return products.products.filter((product) =>
      product.title.toLowerCase().includes(products.search.toLowerCase())
    );
  }, [products.products, products.search]);

  // Motion Variants -------------------------------------
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  if (loading)
    return (
      <Grid container justifyContent="center" aligns="center" style={{ height: "80vh" }}>
        <CircularProgress />
      </Grid>
    );

  if (error)
    return (
      <div>
        <Button onClick={refetch}>Retry</Button>
        Error: {error}
      </div>
    );

  return (
    <>
      <Grid container spacing={2} sx={{ p: 2 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", textAlign: "center" }}>
            🛍️ قائمة المنتجات
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 9 }} sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="ابحث عن منتج..."
            value={products.search}
            onChange={(e) =>
              dispatch({ type: "SET_SEARCH", payload: e.target.value })
            }
          />
        </Grid>

        {/* --- Product Grid with Animation --- */}
        <motion.div
          style={{ width: "100%" }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={3} sx={{ mt: 2, mb: 10 ,}}>
            {filteredProducts.length === 0 && (
              <Typography sx={{ mx: "auto", mt: 3 }} color="text.secondary">
                😕 لا توجد منتجات مطابقة لبحثك.
              </Typography>
            )}

            {filteredProducts.map((product) => (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}

                key={product.id}
                component={motion.div}
                variants={cardVariants}
              >
                <ProductCard
                  {...product}
                  HandleRemoveProduct={(id) => {
                    dispatch({ type: "REMOVE_PRODUCT", payload: id });
                    Toast.showHideToast("تم حذف المنتج", "success");
                  }}
                  HandleUpdateProduct={(id, data) => {
                    dispatch({ type: "UPDATE_PRODUCT", payload: { id, ...data } });
                    Toast.showHideToast("تم تحديث المنتج", "success");
                  }}
                />
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Grid>

      {/* Add Product Modal */}
      <ProductFormModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        onSubmit={(p) => {
          dispatch({
            type: "ADD_PRODUCT",
            payload: { id: Date.now(), ...p },
          });
        }}
      />

      <Fab
        color="success"
        sx={{ position: "fixed", bottom: 16, right: 16 }}
        onClick={() => setOpenModal(true)}
      >
        <AddIcon />
      </Fab>
    </>
  );
}
