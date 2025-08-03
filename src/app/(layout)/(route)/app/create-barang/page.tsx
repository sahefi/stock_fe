"use client"
import { useAppDispatch } from '@/app/redux/hook'
import { addBarang, setBarangList } from '@/app/redux/slices/barangSlice'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
//import { setBarangTerakhir } from '@/store/barangSlice'
//import { AppDispatch } from '@/store'


export default function CreateBarangPage() {
    const dispatch = useAppDispatch()
    const [form, setForm] = useState({
        nama: '',
        kategori: '',
        stok: '',
        satuan: '',
    })
    const [loading, setLoading] = useState(false)
    const userId = '81309512-56c5-47ae-995e-2185ad952f5e'

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/barang`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, stok: Number(form.stok), user_id: userId }),
                credentials: "include",
            })
            const data = await res.json()

            dispatch(addBarang(data))

            setForm({ nama: '', kategori: '', stok: '', satuan: '' })
        } catch (err) {
            alert('Gagal menambahkan barang')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-4">
            <button
                onClick={() => window.history.back()}
                className="w-10 h-10 flex items-center justify-center border border-[#2E5FFF] rounded-full text-[#2E5FFF] mb-4"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="w-5 h-5"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                    />
                </svg>
            </button>

            <h1 className="text-2xl font-bold text-[#2E5FFF] mb-4">Tambah Barang</h1>

            <div className="space-y-3">
                <input
                    type="text"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    placeholder="Nama Barang"
                    className="w-full border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E5FFF]"
                />
                <input
                    type="text"
                    name="kategori"
                    value={form.kategori}
                    onChange={handleChange}
                    placeholder="Kategori"
                    className="w-full border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E5FFF]"
                />
                <input
                    type="number"
                    name="stok"
                    value={form.stok}
                    onChange={handleChange}
                    placeholder="Stok"
                    className="w-full border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E5FFF]"
                />
                <input
                    type="text"
                    name="satuan"
                    value={form.satuan}
                    onChange={handleChange}
                    placeholder="Satuan"
                    className="w-full border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E5FFF]"
                />

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-[#2E5FFF] text-white font-semibold py-3 rounded-xl hover:bg-blue-600 transition"
                >
                    {loading ? 'Menyimpan...' : 'Simpan Barang'}
                </button>
            </div>
        </div>
    )
}
