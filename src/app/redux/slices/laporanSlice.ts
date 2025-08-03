import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TransaksiDetail {
  id: string;
  transaksi_id: string;
  barang_id: string;
  jumlah: number;
  harga_satuan: number;
  total_harga: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface Transaksi {
  id: string;
  user_id: string;
  nama: string;
  jenis_transaksi: string;
  invoice_number: string;
  bukti_pembayaran: string | null;
  tanggal: string;
  grand_total: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  detail: TransaksiDetail[];
}

interface LaporanState {
  list: Transaksi[];
}

const initialState: LaporanState = {
  list: [],
};

const laporanSlice = createSlice({
  name: "laporan",
  initialState,
  reducers: {
    setLaporanList: (state, action: PayloadAction<Transaksi[]>) => {
      state.list = action.payload;
    },
    addLaporan: (state, action: PayloadAction<Transaksi>) => {
      state.list.unshift(action.payload);
    },
    updateLaporan: (state, action: PayloadAction<Transaksi>) => {
      const index = state.list.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteLaporan: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(t => t.id !== action.payload);
    },
    clearLaporan: (state) => {
      state.list = [];
    },
  },
});

export const {
  setLaporanList,
  addLaporan,
  updateLaporan,
  deleteLaporan,
  clearLaporan,
} = laporanSlice.actions;

export default laporanSlice.reducer;
