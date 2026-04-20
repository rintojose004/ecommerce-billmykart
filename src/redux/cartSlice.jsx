import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
  cart: []
}

export const cartSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    addToCart: (state) => {
        
    }
  },
})

export const { addToCart  } = cartSlice.actions

export default cartSlice.reducer