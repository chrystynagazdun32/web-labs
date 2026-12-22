import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarsProvider } from "./context/CarsContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Item from "./pages/Item";
import Cart from "./pages/Cart";

export default function App() {
  return (
    <CarsProvider>
      <BrowserRouter>
        <div style={{ minHeight: "100vh", backgroundColor: "#0b1329" }}>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:id" element={<Item />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CarsProvider>
  );
}