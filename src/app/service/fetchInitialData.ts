 
import { AppDispatch } from "@/app/redux/store";
import { setMyProfile } from "@/app/redux/slices/myProfileSlice";
import { setLaporanList } from "@/app/redux/slices/laporanSlice";
import { setBarangList } from "../redux/slices/barangSlice";
import { setTransaksiList } from "../redux/slices/transaksiSlice";

export async function fetchInitialData(dispatch: AppDispatch) {
  try {
   
       // Fetch laporan
    const laporanRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/laporan`, {
      credentials: "include",
    });

    if (laporanRes.ok) {
      const laporanData = await laporanRes.json();
      dispatch(setLaporanList(laporanData.data.list));
    }

    // Fetch barang
    const barangRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/barang`, {
      credentials: "include",
    });

    if (barangRes.ok) {
      const barangData = await barangRes.json();
      dispatch(setBarangList(barangData.data.list));
    }

    // Fetch transaksi
    const transaksiRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/transaksi`, {
      credentials: "include",
    });

    if (transaksiRes.ok) {
      const transaksiData = await transaksiRes.json();
      dispatch(setTransaksiList(transaksiData.data.list));
    }


    
  } catch (err) {
    console.error("Gagal fetch initial data:", err);
  }
}
