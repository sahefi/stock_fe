import { configureStore } from '@reduxjs/toolkit'
import authenticateSlice from './slices/authenticateSlice'
 import barangSlice from './slices/barangSlice'
import transaksiSlice from './slices/transaksiSlice'
import laporanSlice from './slices/laporanSlice'
import myProfileSlice from './slices/myProfileSlice'

export const store = configureStore({
    reducer: {
        authenticate: authenticateSlice,
        barang: barangSlice,
        transaksi: transaksiSlice,
        laporan: laporanSlice,
        myProfile: myProfileSlice,
    
    },
})


export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch