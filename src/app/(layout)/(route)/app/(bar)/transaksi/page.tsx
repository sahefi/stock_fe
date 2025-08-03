"use client"

import CircularAddIcon from '@/app/components/icons/circular-add'
import PenIcon from '@/app/components/icons/pen'
import SearchIcon from '@/app/components/icons/search'

import TransaksiTitle from '@/app/components/titles/transaksi'
import { useAppSelector } from '@/app/redux/hook'
import Link from 'next/link'
import React, { useState } from 'react'


export default function TransaksiPage() {
 
  const transaksiList = useAppSelector((state) => state.transaksi.list)

  const totalTransaksi = transaksiList?.length || 0


  return (
    <div className='pb-10'>
      {/* Header */}
      <div className='flex flex-row justify-between items-center'>
        <TransaksiTitle />
        <Link href={"create-barang"} className='active:scale-90 transition w-[25px]'>
          <CircularAddIcon />
        </Link>
      </div>






      {/* List Section */}
      <div className='mt-[15px]'>
        <p className='text-[20px] font-bold opacity-80 text-[#2E5FFF]'>Semua Transaksi - {totalTransaksi}</p>
      </div>
      <div className='flex flex-col px-4 space-y-1'>
        {transaksiList.map((transaksi) => (
          <div
            key={transaksi.id}
            className="flex flex-col px-4 py-3 rounded-xl border border-blue-200 shadow-sm"
          >
            <div className="flex flex-row justify-between items-center">
              <div className="flex flex-col">
                <h1 className="text-[16px] font-bold opacity-80 text-[#2E5FFF]">{transaksi.nama_barang}</h1>
                <p className="text-[15px] font-semibold opacity-80 text-[#2E5FFF]">
                  {transaksi.invoice_number}
                </p>
              </div>
              <div className="transition-all active:scale-95 text-[14px] text-[#2E5FFF] font-medium">
                {new Date(transaksi.created_at).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>

            </div>
          </div>
        ))}
      </div>


    </div>
  )
}
