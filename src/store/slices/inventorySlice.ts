import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InventoryState {
  stockLevels: { [productId: string]: number };
  loading: boolean;
  error: string | null;
}

const initialState: InventoryState = {
  stockLevels: {},
  loading: false,
  error: null,
};

export const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    setStockLevels: (state, action: PayloadAction<{ [productId: string]: number }>) => {
      state.stockLevels = action.payload;
      state.loading = false;
      state.error = null;
    },
    updateStockLevel: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
      const { productId, quantity } = action.payload;
      state.stockLevels[productId] = quantity;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { setStockLevels, updateStockLevel, setLoading, setError } = inventorySlice.actions;
export default inventorySlice.reducer;