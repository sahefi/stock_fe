"use client"

import CircularAddIcon from '@/app/components/icons/circular-add'
import ProfileTitle from '@/app/components/titles/profile'
import { useAppDispatch } from '@/app/redux/hook';
import Link from 'next/link';
import React, { useState } from 'react'

export default function ProfilePage() {

   const dispatch = useAppDispatch();

  const [user_name, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/update-profile", {
        method: "POST", // atau PUT sesuai backend kamu
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_name, email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update");

      // Dispatch ke Redux
    //  dispatch(setMyProfile(data));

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
      <Link href={"create-barang"} className='active:scale-90 transition w-[25px]'>
          <CircularAddIcon />
        </Link>
      </div>
      <div className=' flex flex-row mt-10 items-center space-x-5'>
        <div className=' bg-[#2E5FFF] size-[90px] min-w-[90px] rounded-full'></div>
        <div className=' flex flex-col justify-center '>
          <h1 className=' text-[35px] text-[#2E5FFF] font-bold'>John Cena</h1>
          <p className=' text-[20px] text-[#2E5FFF] opacity-80 font-bold'>johncena@gmail.com</p>
        </div>
      </div>
      {/* Ringkasan */}

      <div className='mt-[20px] flex flex-row justify-between space-x-2'>
        <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
          <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
            <p className='text-[16px] font-semibold text-white'>Login Terakhir</p>
          </div>
          <div className='flex flex-col h-[100px] justify-center items-center'>
            <div className='text-[20px] font-bold text-[#2E5FFF]'>24 April 2025</div>
            <div className='text-[20px] font-bold text-[#2E5FFF]'>09:15 WIB</div>
          </div>
        </div>
        <div className='overflow-clip flex flex-col items-center rounded-[17px] border-[3px] border-[#2E5FFF] w-[60%] h-[155px]'>
          <div className='flex items-center justify-center bg-[#2E5FFF] w-full h-[55px]'>
            <p className='text-[16px] font-semibold text-white'>Total Akses</p>
          </div>
          <div className='flex flex-col h-[100px] justify-center items-center'>
            <div className='text-[28px] font-bold text-[#2E5FFF]'>1</div>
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
