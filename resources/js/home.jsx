import "../css/app.css";
import React from "react";
import ReactDOM from "react-dom/client";
import Sdebar from "./components/ui/Sdebar.jsx";

// Langsung render murni tanpa addEventListener
const container = document.getElementById("app");
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(
        <React.StrictMode>
            <Sdebar />
        </React.StrictMode>
    );
}