import React, { createContext, useState } from "react";

export const CarsContext = createContext();

const initialCars = [
  {
    id: 1,
    title: "Hyundai Venue",
    brand: "Hyundai",
    specs: "Потужність: 121 к.с. | Макс. швидкість: 185 км/год",
    description: "Компактний міський кросовер з економічним двигуном 1.6 л Smartstream.",
    price: 21000
  },
  {
    id: 2,
    title: "Dodge Challenger SRT Hellcat",
    brand: "Dodge",
    specs: "Потужність: 717 к.с. | Макс. швидкість: 320 км/год",
    description: "Американський маслкар з компресорним двигуном 6.2 л HEMI V8 та заднім приводом.",
    price: 78000
  },
  {
    id: 3,
    title: "Audi RS7 Sportback",
    brand: "Audi",
    specs: "Потужність: 600 к.с. | Макс. швидкість: 305 км/год",
    description: "Преміальний спортивний ліфтбек із бітурбованим V8 4.0 л TFSI та повним приводом quattro.",
    price: 130000
  },
  {
    id: 4,
    title: "Toyota Supra A80",
    brand: "Toyota",
    specs: "Потужність: 330 к.с. | Макс. швидкість: 250 км/год",
    description: "Культова Toyota Supra з Форсажу з легендарним мотором 2JZ-GTE.",
    price: 85000
  },
  {
    id: 5,
    title: "Honda S2000",
    brand: "Honda",
    specs: "Потужність: 240 к.с. | Макс. швидкість: 240 км/год",
    description: "Двомісний легкий родстер із високообертовим мотором VTEC та ідеальним балансом 50:50.",
    price: 42000
  }
];

export function CarsProvider({ children }) {
  const [cars] = useState(initialCars);

  return (
    <CarsContext.Provider value={{ cars }}>
      {children}
    </CarsContext.Provider>
  );
}