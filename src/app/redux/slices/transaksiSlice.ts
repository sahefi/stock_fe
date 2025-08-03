import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TransaksiItem {
  id: string;
  transaksi_id: string;
  barang_id: string;
  jumlah: number;
  harga_satuan: number;
  total_harga: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  nama_barang: string;
  invoice_number: string;
}

interface TransaksiState {
  list: TransaksiItem[];
}

const initialState: TransaksiState = {
  list: [],
};

const transaksiSlice = createSlice({
  name: "transaksi",
  initialState,
  reducers: {
    setTransaksiList: (state, action: PayloadAction<TransaksiItem[]>) => {
      state.list = action.payload;
    },
    addTransaksiItem: (state, action: PayloadAction<TransaksiItem>) => {
      state.list.push(action.payload);
    },
    updateTransaksiItem: (state, action: PayloadAction<TransaksiItem>) => {
      const index = state.list.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteTransaksiItem: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(item => item.id !== action.payload);
    },
    clearTransaksiList: (state) => {
      state.list = [];
    },
  },
});

export const {
  setTransaksiList,
  addTransaksiItem,
  updateTransaksiItem,
  deleteTransaksiItem,
  clearTransaksiList,
} = transaksiSlice.actions;

export default transaksiSlice.reducer;
