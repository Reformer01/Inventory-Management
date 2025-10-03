import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Supplier } from '../../types';

interface SuppliersState {
  items: Supplier[];
  loading: boolean;
  error: string | null;
  selectedSupplier: Supplier | null;
}

const initialState: SuppliersState = {
  items: [],
  loading: false,
  error: null,
  selectedSupplier: null,
};

const suppliersSlice = createSlice({
  name: 'suppliers',
  initialState,
  reducers: {
    setSuppliers: (state, action: PayloadAction<Supplier[]>) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    addSupplier: (state, action: PayloadAction<Supplier>) => {
      state.items.push(action.payload);
    },
    updateSupplier: (state, action: PayloadAction<Supplier>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteSupplier: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setSelectedSupplier: (state, action: PayloadAction<Supplier | null>) => {
      state.selectedSupplier = action.payload;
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

export const {
  setSuppliers,
  addSupplier,
  updateSupplier,
  deleteSupplier,
  setSelectedSupplier,
  setLoading,
  setError,
} = suppliersSlice.actions;

export default suppliersSlice.reducer;