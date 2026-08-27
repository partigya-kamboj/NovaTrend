import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./Context/CartContext.jsx";
import { WishlistProvider } from "./Context/WishlistContext.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>

    <BrowserRouter>

      <CartProvider>

        <WishlistProvider>

          <App />
          <Toaster
    position="top-right"
    reverseOrder={false}
    toastOptions={{
      duration: 2500,
      style: {
        background: "#0A263C",
        color: "#fff",
        borderRadius: "12px",
      },
    }}
  />

        </WishlistProvider>

      </CartProvider>

    </BrowserRouter>

  </StrictMode>
);