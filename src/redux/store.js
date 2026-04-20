import { configureStore } from "@reduxjs/toolkit";
import fetchProductsReducer from "./fetchProducts";
import fetchProductDetailsReducer from "./fetchProductDetails";
import fetchCategoryProductReducer from "./fetchCategoryProduct";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    productsList: fetchProductsReducer,
    productDetails: fetchProductDetailsReducer,
    categoryProducts: fetchCategoryProductReducer,
    cartItems: cartReducer,
  },
});
