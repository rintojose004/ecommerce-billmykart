import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import paths from "../api/path";

const initialState = {
  isLoading: false,
  data: null,
  isError: null,
  status: null,
};

export const fetchProducts = createAsyncThunk(
  "fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
    //   const response = await axios.get("https://dummyjson.com/products");
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}${paths.products}`);

      return {
        data: response.data,
        status: response.status,
      };
    } catch (error) {
      return rejectWithValue({
        error: error.response?.data?.message || error.message || "Something went wrong",
        status: error.response?.status || null,
      });
    }
  }
);

const fetchProductsSlice = createSlice({
  name: "fetchProducts",
  initialState,
  reducers: {
    resetProducts: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
        state.status = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.isError = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.data = null;
        state.isError = action.payload?.error || action.error.message || "Something went wrong";
        state.status = action.payload?.status || null;
      });
  },
});

export const { resetProducts } = fetchProductsSlice.actions;
export default fetchProductsSlice.reducer;