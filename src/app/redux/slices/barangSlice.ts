import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Barang {
  id: string;
  nama: string;
  kategori: string;
  stok: number;
  satuan: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface BarangState {
  list: Barang[];
}

const initialState: BarangState = {
  list: [],
};

const barangSlice = createSlice({
  name: "barang",
  initialState,
  reducers: {
    setBarangList: (state, action: PayloadAction<Barang[]>) => {
      state.list = action.payload;
    },
    addBarang: (state, action: PayloadAction<Barang>) => {
      state.list.unshift(action.payload);
    },
    updateBarang: (state, action: PayloadAction<Barang>) => {
      const index = state.list.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteBarang: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(b => b.id !== action.payload);
    },
    clearBarang: (state) => {
      state.list = [];
    },
  },
});

export const {
  setBarangList,
  addBarang,
  updateBarang,
  deleteBarang,
  clearBarang,
} = barangSlice.actions;

export default barangSlice.reducer;
