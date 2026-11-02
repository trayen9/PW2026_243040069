import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Mengambil elemen root dari index.html
const rootElement = document.getElementById("root");

// Menampilkan komponen App melalui React
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
