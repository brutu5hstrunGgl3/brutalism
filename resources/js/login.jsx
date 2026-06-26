import "../css/app.css";
import React from "react";
import ReactDOM from "react-dom/client";
import CardDemo from "./components/ui/CardDemo.jsx";

function initLogin() {
    const container = document.getElementById("app");
    if (!container) return;

    const root = ReactDOM.createRoot(container);
    root.render(
        <React.StrictMode>
            <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
                <CardDemo />
            </div>
        </React.StrictMode>
    );
}

// Menunggu HTML Blade selesai di-render seutuhnya oleh browser baru React berjalan
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLogin);
} else {
    initLogin();
}