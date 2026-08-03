import React from "react";
import ReactDOM from "react-dom/client";
import { storage } from "./lib/storage.js";
import App from "./App.jsx";

// Polyfill the window.storage API the app expects (see src/lib/storage.js
// for why, and its limitations).
window.storage = storage;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
