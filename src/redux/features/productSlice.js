import { createSlice } from "@reduxjs/toolkit";

// 🧠 Initial State
const initialState = {
  products: [],
  categories: [],
  loading: false,
  error: null,
};
const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});
export const { setProducts, setCategories, setLoading, setError } = productSlice.actions;
export const fetchProducts = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await fetch("https://fakestoreapi.com/products");

    if (!res.ok) throw new Error("API not responding");

    const data = await res.json();
    dispatch(setProducts(data));
  } catch (err) {
    console.error("Error fetching products:", err);
    dispatch(setError("Failed to fetch products"));
  } finally {
    dispatch(setLoading(false));
  }
};
export const fetchCategories = () => async (dispatch) => {
  try {
    const res = await fetch("https://fakestoreapi.com/products/categories");

    if (!res.ok) throw new Error("Failed to fetch categories");

    const data = await res.json();
    dispatch(setCategories(data));
  } catch (err) {
    console.error("Error fetching categories:", err);
  }
};
export const fetchProductsByCategory = (category) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await fetch(
      `https://fakestoreapi.com/products/category/${category}`
    );

    if (!res.ok) throw new Error("Category fetch failed");

    const data = await res.json();
    dispatch(setProducts(data));
  } catch (err) {
    console.error("Error fetching category products:", err);
    dispatch(setError("Failed to fetch category products"));
  } finally {
    dispatch(setLoading(false));
  }
};
export default productSlice.reducer;
