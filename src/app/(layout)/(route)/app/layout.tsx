"use client"
import React from 'react'
 
import Link from 'next/link'
import { usePathname } from 'next/navigation'
 
import { Provider } from 'react-redux'
import { store } from '@/app/redux/store'
import HomeIcon from '@/app/components/interactive-icons/home'
import BoxIcon from '@/app/components/interactive-icons/box'
import ReportIcon from '@/app/components/interactive-icons/report'
import ChartIcon from '@/app/components/interactive-icons/chart'
import ProfileIcon from '@/app/components/interactive-icons/profile'

export default function BarLayout(
  { children }: { children: React.ReactNode }
) {
    const pathname = usePathname();
  return (
   
    <div className='  h-screen'>
      {/* Pages */}
      <div className=' p-[5%] flex flex-col    w-full'>
        {children}
      </div>

      {/* Bottom Bar*/}
      <div className=' px-[10%] flex flex-row  justify-between items-center rounded-t-[20px] fixed bottom-0 w-[100%] bg-[#2E5FFF] h-[8%]'>
        {/* Home Bar*/}
        <Link href={"/app"} className=' w-[25px]'><HomeIcon  isActive={pathname === "/"} /></Link>
        {/* Barang Bar*/}
        <Link href={"/app/barang"} className=' w-[25px]'><BoxIcon isActive={pathname === "/barang"} /></Link>
        {/* Transaksi Bar*/}
        <Link href={"/app/transaksi"} className=' w-[25px]'><ReportIcon isActive={pathname === "/transaksi"}/></Link>
        {/* Laporan Bar*/}
        <Link href={"/app/laporan"} className=' w-[25px]'><ChartIcon isActive={pathname === "/laporan"}/></Link>
        {/* Profile Bar*/}
        <Link href={"/app/profile"} className=' w-[25px]'><ProfileIcon isActive={pathname === "/profile"}/></Link>
      </div>
    </div>
 
  )
}
