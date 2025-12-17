import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Product } from '../types';

const API_URL = 'http://localhost:3000';

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const response = await axios.get<Product[]>(`${API_URL}/products`);
  return response.data;
});

interface ProductsState {
  items: Product[];
  status: 'idle' | 'loading' | 'failed';
}

const initialState: ProductsState = { items: [], status: 'idle' };

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => { state.status = 'failed'; });
  },
});

export default productsSlice.reducer;