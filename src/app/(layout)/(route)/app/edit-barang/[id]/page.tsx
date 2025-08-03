'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/app/redux/store'
import { updateBarang } from '@/app/redux/slices/barangSlice'

export default function EditBarangPage() {
  const { id } = useParams()
  const router = useRouter()
  const dispatch = useDispatch()

  const barangList = useSelector((state: RootState) => state.barang.list)
  const existingBarang = barangList.find((b) => b.id === id)

  const [form, setForm] = useState({
    nama: '',
    kategori: '',
    stok: 0,
    satuan: '',
  })

  useEffect(() => {
    if (existingBarang) {
      setForm({
        nama: existingBarang.nama,
        kategori: existingBarang.kategori,
        stok: existingBarang.stok,
        satuan: existingBarang.satuan,
      })
    }
  }, [existingBarang])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/barang/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ...form, stok: Number(form.stok) }),
    })

    if (res.ok) {
      const data = await res.json()
      dispatch(updateBarang(data.data)) // update redux
      router.push('/app/barang') // balik ke halaman utama
    } else {
      alert('Gagal update barang')
    }
  }

  return (
    <div className="p-4 max-w-md mx-auto">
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
      <h1 className="text-xl font-bold mb-4">Edit Barang</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
          placeholder="Nama Barang"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          value={form.kategori}
          onChange={(e) => setForm({ ...form, kategori: e.target.value })}
          placeholder="Kategori"
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          value={form.stok}
          onChange={(e) => setForm({ ...form, stok: Number(e.target.value) })}
          placeholder="Stok"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          value={form.satuan}
          onChange={(e) => setForm({ ...form, satuan: e.target.value })}
          placeholder="Satuan"
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Simpan Perubahan
        </button>
      </form>
    </div>
  )
}
