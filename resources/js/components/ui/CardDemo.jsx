import React, { useState } from "react";
import axios from "axios";

// Wajib diaktifkan agar Axios selalu mengirimkan Cookie Session & XSRF-TOKEN
axios.defaults.withCredentials = true;

export default function CardDemo() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");

        try {
            // HANDSHAKE CSRF - Fortify mewajibkan ini agar aman dari serangan CSRF
            await axios.get("/sanctum/csrf-cookie");

            // Tembak langsung ke endpoint bawaan Fortify (/login)
            const response = await axios.post("/login", {
                email: email,
                password: password
            });

            // Periksa respons JSON dari FortifyServiceProvider yang kita set tadi
            if (response.data.status === "success") {
                window.location.href = "/home";
            }

        } catch (error) {
            // Tangkap error throttling (429) atau kredensial salah (422) dari Fortify
            if (error.response && error.response.status === 429) {
                setErrorMessage("Terlalu banyak mencoba login. Silakan tunggu 1 menit.");
            } else if (error.response && error.response.data.errors) {
                setErrorMessage(error.response.data.errors.email[0]);
            } else {
                setErrorMessage("Kredensial salah atau terjadi kesalahan sistem.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-[400px] rounded-xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_#000]">
            <h1 className="text-3xl font-black mb-2">Login Fortify</h1>
            <p className="mb-6 text-sm text-zinc-600">Enter your email below.</p>

            {errorMessage && (
                <div className="mb-4 p-3 border-4 border-black bg-rose-300 font-bold text-xs rounded shadow-[2px_2px_0px_0px_#000]">
                    {errorMessage}
                </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="font-bold block text-sm">Email</label>
                    <input
                        type="email"
                        required
                        className="mt-2 w-full border-4 border-black p-3 rounded-md focus:outline-none bg-zinc-50"
                        placeholder="m@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label className="font-bold block text-sm">Password</label>
                    <input
                        type="password"
                        required
                        className="mt-2 w-full border-4 border-black p-3 rounded-md focus:outline-none bg-zinc-50"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 w-full bg-cyan-400 border-4 border-black py-3 rounded-md font-bold shadow-[4px_4px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition disabled:opacity-50 text-center"
                >
                    {loading ? "Menghubungkan ke Fortify..." : "Log In"}
                </button>
            </form>
        </div>
    );
}