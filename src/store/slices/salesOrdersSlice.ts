import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SalesOrder {
  id: string;
  customerId: string;
  products: Array<{ productId: string; quantity: number; unitPrice: number }>;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  expectedDeliveryDate: string;
  totalAmount: number;
}

interface SalesOrdersState {
  items: SalesOrder[];
  loading: boolean;
  error: string | null;
  selectedSalesOrder: SalesOrder | null;
}

const initialState: SalesOrdersState = {
  items: [],
  loading: false,
  error: null,
  selectedSalesOrder: null,
};

const salesOrdersSlice = createSlice({
  name: 'salesOrders',
  initialState,
  reducers: {
    setSalesOrders: (state, action: PayloadAction<SalesOrder[]>) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    addSalesOrder: (state, action: PayloadAction<SalesOrder>) => {
      state.items.push(action.payload);
    },
    updateSalesOrder: (state, action: PayloadAction<SalesOrder>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteSalesOrder: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setSelectedSalesOrder: (state, action: PayloadAction<SalesOrder | null>) => {
      state.selectedSalesOrder = action.payload;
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
  setSalesOrders,
  addSalesOrder,
  updateSalesOrder,
  deleteSalesOrder,
  setSelectedSalesOrder,
  setLoading,
  setError,
} = salesOrdersSlice.actions;

export default salesOrdersSlice.reducer;