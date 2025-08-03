"use client"

import CircularAddIcon from '@/app/components/icons/circular-add'
import ProfileTitle from '@/app/components/titles/profile'
import { useAppDispatch, useAppSelector } from '@/app/redux/hook';
import { setMyProfile, updateMyProfile } from '@/app/redux/slices/myProfileSlice';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

export default function ProfilePage() {

  const dispatch = useAppDispatch();
  const myProfileData = useAppSelector((state) => state.myProfile.data)
  const [user_name, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await axios.post('/api/v1/auth/logout')
      router.replace('/')
    } catch (error) {
      console.error('Logout gagal:', error)
      alert('Gagal logout, coba lagi.')
    }
  }

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/profile`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_name, email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update");


      dispatch(updateMyProfile(data));

      alert("Profil berhasil diperbarui!");
    } catch (err) {
      alert("Gagal memperbarui profil.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <div className=' flex flex-row justify-between items-center'>
        <div> <ProfileTitle /></div>
        <button
          onClick={handleLogout}
          title="Logout"
          className="  w-12 h-12 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-all"
        >
          {/* Icon Logout */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1"
            />
          </svg>
        </button>
      </div>
      <div className=' flex flex-row mt-10 items-center space-x-5'>
        <div className=' bg-[#2E5FFF] size-[90px] min-w-[90px] rounded-full'></div>
        <div className=' flex flex-col justify-center '>
          <h1 className=' text-[35px] text-[#2E5FFF] font-bold'>{myProfileData?.user_name}</h1>
          <p className=' text-[20px] text-[#2E5FFF] opacity-80 font-bold'>{myProfileData?.email}</p>
        </div>
      </div>
      {/* Ringkasan */}

      <div className='mt-[20px] flex flex-row justify-between space-x-2'>
        <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
          <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
            <p className='text-[16px] font-semibold text-white'>Login Terakhir</p>
          </div>
          <div className='flex flex-col h-[100px] justify-center items-center'>
            <div className='text-[20px] font-bold text-[#2E5FFF]'>{myProfileData?.last_login}</div>
            {/*<div className='text-[20px] font-bold text-[#2E5FFF]'>09:15 WIB</div> */}
          </div>
        </div>
        <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
          <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
            <p className='text-[16px] font-semibold text-white'>Total Akses</p>
          </div>
          <div className='flex flex-col h-[100px] justify-center items-center'>
            <div className='text-[28px] font-bold text-[#2E5FFF]'>{myProfileData?.login_count}</div>
            <div className='text-[20px] font-bold text-[#2E5FFF]'>Kali</div>
          </div>
        </div>
      </div>

      {/* Edit Profile */}

      <div className="p-4 space-y-4">
        <h1 className="text-[20px] font-bold text-[#2E5FFF]">Edit Profil</h1>

        <input
          type="text"
          placeholder="Nama Baru"
          value={user_name}
          onChange={(e) => setUserName(e.target.value)}
          className="w-full px-4 py-2 border border-[#2E5FFF] rounded-md focus:outline-none"
        />
        <input
          type="email"
          placeholder="Email Baru"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border border-[#2E5FFF] rounded-md focus:outline-none"
        />

        <button
          disabled={loading}
          onClick={handleSubmit}
          className="bg-[#2E5FFF] text-white font-semibold py-2 px-4 rounded-md w-full active:scale-95 transition"
        >
          {loading ? "Menyimpan..." : "Simpan"}
        </button>
      </div>

    </div>
  )
}
