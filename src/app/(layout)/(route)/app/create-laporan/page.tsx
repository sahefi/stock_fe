"use client"

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'
import { addLaporan } from '@/app/redux/slices/laporanSlice'

export default function CreateLaporanPage() {
    const dispatch = useDispatch()
    const userId = '81309512-56c5-47ae-995e-2185ad952f5e'

    const [form, setForm] = useState({
        nama: '',
        jenis_transaksi: 'penjualan',
        invoice_number: '',
        tanggal: new Date().toISOString().split('T')[0],
        detail: [
            {
                id: uuidv4(),
                barang_id: '',
                jumlah: 1,
                harga_satuan: 0,
                total_harga: 0,
            },
        ],
    })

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
                    barang_id: '',
                    jumlah: 1,
                    harga_satuan: 0,
                    total_harga: 0,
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
            user_id: userId,
            nama: form.nama,
            jenis_transaksi: form.jenis_transaksi,
            invoice_number: form.invoice_number,
            tanggal: new Date(form.tanggal).toISOString(),
            grand_total: form.detail.reduce((sum, item) => sum + item.total_harga, 0),
            detail: form.detail.map(({ id, ...rest }) => rest),
        }

        try {
            const res = await axios.post('/api/laporan', payload)
            //validasi
            dispatch(addLaporan(res.data))
            alert('Laporan berhasil dibuat!')
            window.history.back()
        } catch (err) {
            
            console.error(err)
            alert('Gagal membuat laporan')
        }
    }

    return (
        <div className="p-4 space-y-6 pb-10">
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

            <h1 className="text-xl font-bold text-[#2E5FFF]">Buat Laporan Transaksi</h1>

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
                {form.detail.map((item, index) => (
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
                            onChange={(e) => handleDetailChange(item.id, 'harga_satuan', parseInt(e.target.value))}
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
                Simpan Laporan
            </button>
        </div>
    )
}
