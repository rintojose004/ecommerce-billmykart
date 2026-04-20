import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import paths from "../api/path";

const initialState = {
  isLoading: false,
  data: null,
  isError: null,
  status: null,
};

export const fetchProductDetails = createAsyncThunk(
  "fetchProductDetails",
  async (id, { rejectWithValue, }) => {
    try {
    //   const response = await axios.get("https://dummyjson.com/products");
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}${paths.products}${id}`);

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

const fetchProductDetailsSlice = createSlice({
  name: "fetchProductDetails",
  initialState,
  reducers: {
    resetProducts: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductDetails.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
        state.status = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.isError = null;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.data = null;
        state.isError = action.payload?.error || action.error.message || "Something went wrong";
        state.status = action.payload?.status || null;
      });
  },
});

export const { resetProducts } = fetchProductDetailsSlice.actions;
export default fetchProductDetailsSlice.reducer;