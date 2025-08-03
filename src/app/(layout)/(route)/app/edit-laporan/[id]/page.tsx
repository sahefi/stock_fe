'use client'

import { useParams, useRouter } from 'next/navigation'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { RootState } from '@/app/redux/store'
import { updateLaporan } from '@/app/redux/slices/laporanSlice'
import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'

export default function EditLaporanPage() {
  const { id } = useParams()
  const router = useRouter()
  const dispatch = useDispatch()

  const laporanList = useSelector((state: RootState) => state.laporan.list)
  const laporan = laporanList.find((l) => l.id === id)

  const [form, setForm] = useState({
    nama: '',
    jenis_transaksi: 'penjualan',
    invoice_number: '',
    tanggal: '',
    bukti_pembayaran: null as string | null,
    detail: [] as {
      id: string
      transaksi_id: string
      barang_id: string
      jumlah: number
      harga_satuan: number
      total_harga: number
      created_at: string
      updated_at: string
      deleted_at: string | null
    }[],
  })

  useEffect(() => {
    if (laporan) {
      setForm({
        nama: laporan.nama,
        jenis_transaksi: laporan.jenis_transaksi,
        invoice_number: laporan.invoice_number,
        tanggal: laporan.tanggal.split('T')[0],
        bukti_pembayaran: laporan.bukti_pembayaran,
        detail: laporan.detail.map((item) => ({
          ...item,
        })),
      })
    }
  }, [laporan])

  const handleDetailChange = (id: string, key: string, value: any) => {
    const detail = form.detail.map((item) =>
      item.id === id
        ? {
            ...item,
            [key]: value,
            total_harga:
              key === 'jumlah' || key === 'harga_satuan'
                ? (key === 'jumlah' ? value : item.jumlah) *
                  (key === 'harga_satuan' ? value : item.harga_satuan)
                : item.total_harga,
          }
        : item
    )
    setForm({ ...form, detail })
  }

  const handleAddDetail = () => {
    setForm({
      ...form,
      detail: [
        ...form.detail,
        {
          id: uuidv4(),
          transaksi_id: id as string,
          barang_id: '',
          jumlah: 1,
          harga_satuan: 0,
          total_harga: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          deleted_at: null,
        },
      ],
    })
  }

  const handleRemoveDetail = (id: string) => {
    setForm({
      ...form,
      detail: form.detail.filter((item) => item.id !== id),
    })
  }

  const handleSubmit = async () => {
    const payload = {
      id: id as string,
      user_id: laporan?.user_id || '',
      nama: form.nama,
      jenis_transaksi: form.jenis_transaksi,
      invoice_number: form.invoice_number,
      bukti_pembayaran: form.bukti_pembayaran,
      tanggal: new Date(form.tanggal).toISOString(),
      grand_total: form.detail.reduce((sum, item) => sum + item.total_harga, 0),
      created_at: laporan?.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
      deleted_at: null,
      detail: form.detail.map((item) => ({
        ...item,
        updated_at: new Date().toISOString(),
      })),
    }

    try {
      const res = await axios.put(`/api/laporan/${id}`, payload)
      dispatch(updateLaporan(res.data))
      alert('Laporan berhasil diupdate!')
      router.push('/laporan')
    } catch (err) {
      console.error(err)
      alert('Gagal update laporan')
    }
  }

  if (!laporan) {
    return <p className="p-4 text-center text-gray-500">Laporan tidak ditemukan.</p>
  }

  return (
    <div className="p-4 space-y-6 pb-10">
      <button
        onClick={() => router.back()}
        className="w-10 h-10 flex items-center justify-center border border-[#2E5FFF] rounded-full text-[#2E5FFF] mb-4"
      >
        ←
      </button>

      <h1 className="text-xl font-bold text-[#2E5FFF]">Edit Laporan Transaksi</h1>

      <div className="space-y-2">
        <input
          type="text"
          placeholder="Nama Transaksi"
          className="w-full border p-2 rounded-md"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
        />
        <select
          className="w-full border p-2 rounded-md"
          value={form.jenis_transaksi}
          onChange={(e) => setForm({ ...form, jenis_transaksi: e.target.value })}
        >
          <option value="penjualan">Penjualan</option>
          <option value="pembelian">Pembelian</option>
        </select>
        <input
          type="text"
          placeholder="Nomor Invoice"
          className="w-full border p-2 rounded-md"
          value={form.invoice_number}
          onChange={(e) => setForm({ ...form, invoice_number: e.target.value })}
        />
        <input
          type="date"
          className="w-full border p-2 rounded-md"
          value={form.tanggal}
          onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
        />
      </div>

      <div className="space-y-4">
        <p className="font-semibold">Detail Barang:</p>
        {form.detail.map((item) => (
          <div key={item.id} className="border p-3 rounded-md space-y-2">
            <input
              type="text"
              placeholder="Barang ID"
              className="w-full border p-2 rounded-md"
              value={item.barang_id}
              onChange={(e) => handleDetailChange(item.id, 'barang_id', e.target.value)}
            />
            <input
              type="number"
              placeholder="Jumlah"
              className="w-full border p-2 rounded-md"
              value={item.jumlah}
              onChange={(e) => handleDetailChange(item.id, 'jumlah', parseInt(e.target.value))}
            />
            <input
              type="number"
              placeholder="Harga Satuan"
              className="w-full border p-2 rounded-md"
              value={item.harga_satuan}
              onChange={(e) =>
                handleDetailChange(item.id, 'harga_satuan', parseInt(e.target.value))
              }
            />
            <p className="text-right text-sm text-gray-600">
              Total: Rp {item.total_harga.toLocaleString('id-ID')}
            </p>
            {form.detail.length > 1 && (
              <button
                onClick={() => handleRemoveDetail(item.id)}
                className="text-red-500 text-sm"
              >
                Hapus
              </button>
            )}
          </div>
        ))}
        <button
          onClick={handleAddDetail}
          className="bg-[#2E5FFF] text-white px-4 py-2 rounded-md w-full"
        >
          + Tambah Barang
        </button>
      </div>

      <div className="text-right font-bold">
        Grand Total: Rp{' '}
        {form.detail.reduce((sum, item) => sum + item.total_harga, 0).toLocaleString('id-ID')}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-[#2E5FFF] text-white py-2 rounded-md"
      >
        Simpan Perubahan
      </button>
    </div>
  )
}
