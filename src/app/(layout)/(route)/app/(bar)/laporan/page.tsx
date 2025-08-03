"use client"
import TransactionBarChart from '@/app/components/charts/transaction-bar-chart'
import CircularAddIcon from '@/app/components/icons/circular-add'
import PenIcon from '@/app/components/icons/pen'
import LaporanTitle from '@/app/components/titles/laporan'
import { useAppSelector } from '@/app/redux/hook'
import { generateChartData } from '@/app/utils/generateChartData'
import { generateChartFromTransaksi } from '@/app/utils/generateChartFromTransaksi'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'



export default function ChartPage() {
  const [mode, setMode] = useState<'9' | '30'>('9')

  const transaksiList = useAppSelector((state) => state.transaksi.list)
  const totalPenjualan = transaksiList.reduce((total, item) => {
    return total + item.total_harga;
  }, 0);
  const transaksiUnik = new Set<string>();
  transaksiList.forEach(item => transaksiUnik.add(item.transaksi_id));
  const transaksiBerhasil = transaksiUnik.size;
  const data = generateChartFromTransaksi(transaksiList, mode === '9' ? 9 : 30)

  const laporanList = useAppSelector((state) => state.laporan.list)

  const totalLaporan = laporanList?.length || 0

  const router = useRouter()
  return (
    <div className="pb-10">
      <div className='flex flex-row justify-between items-center'>
        <LaporanTitle />
        <Link href={"create-barang"} className='active:scale-90 transition w-[25px]'>
          <CircularAddIcon />
        </Link>
      </div>
      <div className="flex space-x-4 mb-4 mt-5">
        <button
          onClick={() => setMode('9')}
          className={`px-4 py-2 rounded-[5px] w-full  ${mode === '9' ? 'bg-[#2E5FFF] text-white' : ' text-[#2E5FFF] border-2 border-[#2E5FFF] '}`}
        >
          9 Hari
        </button>
        <button
          onClick={() => setMode('30')}
          className={`px-4 py-2 rounded-[5px] w-full  ${mode === '30' ? 'bg-[#2E5FFF] text-white' : ' text-[#2E5FFF] border-2 border-[#2E5FFF] '}`}
        >
          30 Hari
        </button>
      </div>

      <div className=' mr-7'>
        <TransactionBarChart data={data} />
      </div>

      {/* Ringkasan */}

      <div className='mt-[5px] flex flex-row justify-between space-x-2'>
        <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
          <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
            <p className='text-[16px] font-semibold text-white'>Total Penjualan</p>
          </div>
          <div className='flex flex-col h-[100px] justify-center items-center'>
            <div className='text-[28px] font-bold text-[#2E5FFF]'>{totalPenjualan}</div>
            <div className='text-[20px] font-bold text-[#2E5FFF]'>Barang</div>
          </div>
        </div>
        <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
          <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
            <p className='text-[16px] font-semibold text-white'>Transaksi Berhasil</p>
          </div>
          <div className='flex flex-col h-[100px] justify-center items-center'>
            <div className='text-[28px] font-bold text-[#2E5FFF]'>{transaksiBerhasil}</div>
            <div className='text-[20px] font-bold text-[#2E5FFF]'>Barang</div>
          </div>
        </div>
      </div>

      {/* List Laporan */}
      {/* List Section */}
      <div className='mt-[15px] flex flex-row justify-between items-center'>
        <p className='text-[20px] font-bold opacity-80 text-[#2E5FFF]'>Laporan - {totalLaporan}</p>
        <Link href={"create-laporan"} className='active:scale-90 transition w-[25px]'>
          <CircularAddIcon />
        </Link>
      </div>
      <div className='flex flex-col px-4 space-y-1'>
        {laporanList.map((laporan) => (
          <div
            key={laporan.id}
            className="flex flex-col px-4 py-3 rounded-xl border border-blue-200 shadow-sm"
          >
            <div className="flex flex-row justify-between items-center">
              <div className="flex flex-col">
                <h1 className="text-[16px] font-bold opacity-80 text-[#2E5FFF]">{laporan.nama}</h1>
                <p className="text-[15px] font-semibold opacity-80 text-[#2E5FFF]">
                  {laporan.jenis_transaksi}
                </p>
              </div>
              <button  onClick={() => router.push(`/app/edit-laporan/${laporan.id}`)} className="transition-all active:scale-95 w-[20px]">
                <PenIcon />
              </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
