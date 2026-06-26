import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react'; // 1. Wajib import plugin React
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';
import path from 'path'; // Digunakan untuk mendefinisikan alias '@'

export default defineConfig({
    plugins: [
        laravel({
            // 2. Daftarkan file login.jsx dan home.jsx ke dalam input asset Vite
            input: [
                'resources/css/app.css', 
                'resources/js/login.jsx', 
                'resources/js/home.jsx'
            ],
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        react(), // 3. Panggil plugin react setelah plugin laravel
        tailwindcss(),
    ],
    // 4. Tambahkan resolve alias agar pencarian file seperti "@/components/..." berfungsi murni
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "resources/js"),
        },
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});