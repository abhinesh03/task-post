import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { CartResponse } from '../types';

const API_URL = 'http://localhost:3000';

// Async Thunks
export const fetchCart = createAsyncThunk('cart/fetch', async () => {
  const response = await axios.get<CartResponse>(`${API_URL}/cart`);
  return response.data;
});

export const addToCart = createAsyncThunk(
  'cart/add',
  async ({ productId, quantity }: { productId: number; quantity: number }, { dispatch }) => {
    await axios.post(`${API_URL}/cart`, { productId, quantity });
    dispatch(fetchCart()); // Refresh cart after update
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/remove',
  async (id: number, { dispatch }) => {
    await axios.delete(`${API_URL}/cart/${id}`);
    dispatch(fetchCart()); // Refresh cart after update
  }
);

interface CartState {
  data: CartResponse;
  status: 'idle' | 'loading' | 'failed';
}

const initialState: CartState = {
  data: { items: [], totalCount: 0, totalPrice: 0 },
  status: 'idle',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = 'idle';
        state.data = action.payload;
      })
      .addCase(fetchCart.rejected, (state) => { state.status = 'failed'; });
  },
});

export default cartSlice.reducer;