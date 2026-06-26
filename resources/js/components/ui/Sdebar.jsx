// 1. PERBAIKAN: Pastikan useEffect di-import dari 'react'
import React, { useState, useEffect } from "react"
import axios from "axios"
import { Home, Users, DollarSign, ShoppingBag, BarChart2, Bell, Settings, LogOut, ArrowUpRight } from "lucide-react"

axios.defaults.withCredentials = true;

const stats = [
    { title: "Total Pendapatan", value: "Rp 14.200.000", change: "+12%", color: "bg-emerald-300", icon: DollarSign },
    { title: "Pengguna Baru", value: "1,240 Orang", change: "+4.5%", color: "bg-amber-300", icon: Users },
    { title: "Total Penjualan", value: "320 Produk", change: "+23%", color: "bg-purple-300", icon: ShoppingBag },
]

const recentActivity = [
    { user: "Ahmad Jati", email: "ahmad@example.com", status: "Sukses", amount: "Rp 450.000", date: "Hari ini, 14:20" },
    { user: "Siti Rahma", email: "siti.r@example.com", status: "Pending", amount: "Rp 1.200.000", date: "Hari ini, 11:05" },
    { user: "Budi Santoso", email: "budi@example.com", status: "Gagal", amount: "Rp 320.000", date: "Kemarin, 18:45" },
]

export default function DashboardDemo() {
    const [loading, setLoading] = useState(false);

    // 2. PERBAIKAN: Deklarasikan state 'user' agar bisa dipanggil di useEffect dan return
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                // 1. Ambil cookie CSRF terlebih dahulu dari Laravel Sanctum
                await axios.get("/sanctum/csrf-cookie");

                // 2. Baru ambil data user auth
                const response = await axios.get("/api/user");

                // Cek di console log browser Anda, apakah datanya berhasil masuk
                console.log("Data user berhasil didapat:", response.data);

                setUser(response.data);
            } catch (error) {
                // Jika gagal, log ini akan memunculkan alasan detailnya di Console (F12)
                console.error("Gagal menangkap data user auth:", error.response?.data || error.message);

                // Jika tidak login/unauthorized, Anda bisa lempar kembali ke login (opsional)
                // window.location.href = "/login";
            }
        };

        fetchUser();
    }, []);

    const handleLogout = async () => {
        if (loading) return;
        setLoading(true);

        try {
            const response = await axios.post("/logout");
            if (response.data.status === "success") {
                window.location.href = "/login";
            }
        } catch (error) {
            console.error("Gagal logout:", error.response?.data || error.message);
            window.location.href = "/login";
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-orange-50 text-black font-sans p-6 selection:bg-yellow-300">

            {/* 1. TOPBAR / HEADER */}
            <header className="w-full bg-white border-4 border-black p-4 rounded-xl shadow-[6px_6px_0px_0px_#000] mb-8 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-black text-white flex items-center justify-center rounded-lg font-black text-xl">
                        D
                    </div>
                    <h1 className="text-2xl font-black tracking-tight">DASHBOARD</h1>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 border-4 border-black bg-yellow-300 rounded-md font-bold shadow-[3px_3px_0px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition">
                        <Bell className="h-5 w-5" />
                    </button>
                    <div className="flex items-center gap-2 border-4 border-black p-1.5 px-3 bg-white rounded-md font-bold">
                        <div className="w-6 h-6 rounded-full bg-cyan-400 border-2 border-black" />
                        <span className="hidden sm:inline text-sm">
                            {user ? user.name : "Loading..."}
                        </span>
                    </div>
                </div>
            </header>

            {/* MAIN LAYOUT WRAPPER */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* 2. SIDEBAR NAVIGASI */}
                <aside className="lg:col-span-1 bg-white border-4 border-black p-4 rounded-xl shadow-[6px_6px_0px_0px_#000] h-fit space-y-2">
                    <p className="text-xs font-black uppercase text-zinc-400 px-2 mb-2 tracking-wider">Main Navigation</p>

                    <a href="#" className="flex items-center gap-3 p-3 bg-cyan-400 border-4 border-black rounded-lg font-black shadow-[4px_4px_0px_0px_#000]">
                        <Home className="h-5 w-5" />
                        <span>Overview</span>
                    </a>

                    <a href="#" className="flex items-center gap-3 p-3 bg-white border-4 border-black rounded-lg font-bold hover:bg-zinc-100 transition">
                        <BarChart2 className="h-5 w-5" />
                        <span>Analytics</span>
                    </a>

                    <a href="#" className="flex items-center gap-3 p-3 bg-white border-4 border-black rounded-lg font-bold hover:bg-zinc-100 transition">
                        <Settings className="h-5 w-5" />
                        <span>Settings</span>
                    </a>

                    <a href="#" className="flex items-center gap-3 p-3 bg-white border-4 border-black rounded-lg font-bold hover:bg-zinc-100 transition ">
                        <Settings className="h-5 w-5" />
                        <span>Tools</span>
                    </a>

                    <hr className="border-2 border-black my-4" />

                    <button
                        onClick={handleLogout}
                        disabled={loading}
                        type="button"
                        className="w-full flex items-center gap-3 p-3 bg-rose-400 border-4 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition text-left disabled:opacity-50"
                    >
                        <LogOut className="h-5 w-5" />
                        <span>{loading ? "Logging out..." : "Logout"}</span>
                    </button>
                </aside>

                {/* 3. AREA KONTEN UTAMA */}
                <main className="lg:col-span-3 space-y-6">

                    {/* STATS GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_0px_#000] relative overflow-hidden">
                                <div className={`absolute top-0 right-0 border-b-4 border-l-4 border-black p-2 ${stat.color}`}>
                                    <stat.icon className="h-5 w-5" />
                                </div>
                                <p className="text-sm font-bold text-zinc-500 mb-1">{stat.title}</p>
                                <p className="text-2xl font-black">{stat.value}</p>
                                <span className="inline-block mt-2 text-xs font-black bg-black text-white px-2 py-0.5 rounded">
                                    {stat.change}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* MAIN DATA TABLE */}
                    <div className="bg-white border-4 border-black p-6 rounded-xl shadow-[8px_8px_0px_0px_#000]">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-black">Aktivitas Transaksi Terbaru</h2>
                            <button className="flex items-center gap-1 text-sm font-black border-4 border-black bg-white p-2 px-3 rounded-md shadow-[3px_3px_0px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition">
                                Lihat Semua <ArrowUpRight className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="overflow-x-auto border-4 border-black rounded-lg">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-zinc-100 border-b-4 border-black font-black text-sm">
                                        <th className="p-3 border-r-2 border-black">Pelanggan</th>
                                        <th className="p-3 border-r-2 border-black hidden sm:table-cell">Waktu</th>
                                        <th className="p-3 border-r-2 border-black">Status</th>
                                        <th className="p-3">Jumlah</th>
                                    </tr>
                                </thead>
                                <tbody className="font-bold divide-y-2 divide-black">
                                    {recentActivity.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-zinc-50 transition-colors">
                                            <td className="p-3 border-r-2 border-black">
                                                <div className="font-black">{row.user}</div>
                                                <div className="text-xs text-zinc-500 font-normal">{row.email}</div>
                                            </td>
                                            <td className="p-3 border-r-2 border-black text-sm text-zinc-600 hidden sm:table-cell">
                                                {row.date}
                                            </td>
                                            <td className="p-3 border-r-2 border-black">
                                                <span className={`inline-block text-xs font-black px-2 py-1 border-2 border-black rounded ${row.status === 'Sukses' ? 'bg-emerald-300' :
                                                    row.status === 'Pending' ? 'bg-amber-300' : 'bg-rose-300'
                                                    }`}>
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td className="p-3 font-black">
                                                {row.amount}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table> {/* PERBAIKAN: Typo penutup tabel sebelumnya </tbale> */}
                        </div>
                    </div>

                </main>
            </div>
        </div>
    )
}