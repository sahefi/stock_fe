"use client"

import React, { useState } from 'react'
import StokCepatTitle from '../../../components/titles/stokcepat'
import SettingSlidersIcon from '../../../components/icons/setting-slider'
import SearchIcon from '../../../components/icons/search'
import CircularAddIcon from '../../../components/icons/circular-add'
import Link from 'next/link'
import PenIcon from '../../../components/icons/pen'
import { useAppSelector } from '../../../redux/hook'
import { useRouter } from 'next/navigation'

export default function MainPage() {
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
        <StokCepatTitle />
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
          placeholder="Search Stok"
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
          {/* Ringkasan */}
          <div className='mt-[30px]'>
            <p className='text-[20px] font-bold opacity-80 text-[#2E5FFF]'>Ringkasan Stok</p>
          </div>
          <div className='mt-[5px] flex flex-row justify-between space-x-2'>
            <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
              <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
                <p className='text-[16px] font-semibold text-white'>Stok Hampir Habis</p>
              </div>
              <div className='flex flex-col h-[100px] justify-center items-center'>
                <div className='text-[28px] font-bold text-[#2E5FFF]'>{jumlahStokHampirHabis}</div>
                <div className='text-[20px] font-bold text-[#2E5FFF]'>Barang</div>
              </div>
            </div>
            <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
              <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
                <p className='text-[16px] font-semibold text-white'>Total Jenis Barang</p>
              </div>
              <div className='flex flex-col h-[100px] justify-center w-full items-center bg-[#2E5FFF]'>
                <div className='text-[28px] font-bold text-white'>{totalJenisBarang}</div>
                <div className='text-[20px] font-bold text-white'>Barang</div>
              </div>
            </div>
          </div>

          {/* List Section */}
          <div className='mt-[15px]'>
            <p className='text-[20px] font-bold opacity-80 text-[#2E5FFF]'>Stok Hampir Habis - {jumlahStokHampirHabis}</p>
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
