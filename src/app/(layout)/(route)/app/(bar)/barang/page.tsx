"use client"

import CircularAddIcon from '@/app/components/icons/circular-add'
import PenIcon from '@/app/components/icons/pen'
import SearchIcon from '@/app/components/icons/search'
import BarangTitle from '@/app/components/titles/barang'
import { useAppSelector } from '@/app/redux/hook'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'


export default function BarangPage() {
  const [searchText, setSearchText] = useState("")
  const barangList = useAppSelector((state) => state.barang.list)

  const totalJenisBarang = barangList?.length || 0
  const jumlahStokHampirHabis = barangList?.filter((b) => b.stok <= 3).length || 0

  const filteredList = searchText
    ? barangList.filter((barang) =>
      barang.nama.toLowerCase().includes(searchText.toLowerCase())
    )
    : []

  const isSearching = searchText.trim().length > 0
  const router = useRouter()
  return (
    <div className='pb-10'>
      {/* Header */}
      <div className='flex flex-row justify-between items-center'>
        <BarangTitle />
        <Link href={"app/create-barang"} className='active:scale-90 transition w-[25px]'>
          <CircularAddIcon />
        </Link>
      </div>

      {/* Search Bar */}
      <div className='px-4 flex flex-row items-center mt-[40px] rounded-[17px] border-[3px] border-[#2E5FFF] w-full h-[55px]'>
        <div className='w-[30px]'>
          <SearchIcon />
        </div>
        <input
          type="text"
          placeholder="Search Barang"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="ml-4 bg-transparent w-full outline-none text-[#2E5FFF] font-semibold placeholder-[#2E5FFF] placeholder-opacity-50"
        />
      </div>

      {/* Search Results */}
      {isSearching ? (
        <div className='mt-6 px-4 space-y-2'>
          {filteredList.length > 0 ? (
            filteredList.map((barang) => (
              <div
                key={barang.id}
                className="flex flex-col px-4 py-3 rounded-xl border border-blue-200 shadow-sm"
              >
                <div className="flex flex-row justify-between items-center">
                  <div className="flex flex-col">
                    <h1 className="text-[16px] font-bold opacity-80 text-[#2E5FFF]">{barang.nama}</h1>
                    <p className="text-[15px] font-semibold opacity-80 text-[#2E5FFF]">
                      Stok: {barang.stok}
                    </p>
                  </div>
                 <button onClick={() => router.push(`/app/edit-barang/${barang.id}`)} className="transition-all active:scale-95 w-[20px]">
                    <PenIcon />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-sm text-gray-400 mt-6">Tidak ada hasil</p>
          )}
        </div>
      ) : (
        <>


          {/* List Section */}
          <div className='mt-[15px]'>
            <p className='text-[20px] font-bold opacity-80 text-[#2E5FFF]'>Semua Barang - {totalJenisBarang}</p>
          </div>
          <div className='flex flex-col px-4 space-y-1'>
            {barangList.map((barang) => (
              <div
                key={barang.id}
                className="flex flex-col px-4 py-3 rounded-xl border border-blue-200 shadow-sm"
              >
                <div className="flex flex-row justify-between items-center">
                  <div className="flex flex-col">
                    <h1 className="text-[16px] font-bold opacity-80 text-[#2E5FFF]">{barang.nama}</h1>
                    <p className="text-[15px] font-semibold opacity-80 text-[#2E5FFF]">
                      Stok: {barang.stok}
                    </p>
                  </div>
                  <button onClick={() => router.push(`/app/edit-barang/${barang.id}`)} className="transition-all active:scale-95 w-[20px]">
                    <PenIcon />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
