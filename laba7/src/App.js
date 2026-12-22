import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import "./App.css";

const initialCars = [
  {
    id: 1,
    title: "Hyundai Venue",
    specs: "Потужність: 121 к.с. | Макс. швидкість: 185 км/год",
    price: 21000,
    description: "Компактний міський кросовер з економічним двигуном 1.6 л Smartstream."
  },
  {
    id: 2,
    title: "Dodge Challenger SRT Hellcat",
    specs: "Потужність: 717 к.с. | Макс. швидкість: 320 км/год",
    price: 78000,
    description: "Американський маслкар з компресорним двигуном 6.2 л HEMI V8 та заднім приводом."
  },
  {
    id: 3,
    title: "Audi RS7 Sportback",
    specs: "Потужність: 600 к.с. | Макс. швидкість: 305 км/год",
    price: 130000,
    description: "Преміальний спортивний ліфтбек із бітурбованим V8 4.0 л TFSI та повним приводом quattro."
  },
  {
    id: 4,
    title: "Toyota Supra A80",
    specs: "Потужність: 330 к.с. | Макс. швидкість: 250 км/год",
    price: 85000,
    description: "Культова Toyota Supra з Форсажу з легендарним мотором 2JZ-GTE."
  },
  {
    id: 5,
    title: "Honda S2000",
    specs: "Потужність: 240 к.с. | Макс. швидкість: 240 км/год",
    price: 42000,
    description: "Двомісний легкий родстер із високообертовим мотором VTEC та ідеальним балансом 50:50."
  }
];

export default function App() {
  const [cars] = useState(initialCars);

  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home cars={cars} />} />
          <Route path="/catalog" element={<Catalog cars={cars} />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}