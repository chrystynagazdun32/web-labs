import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CarsContext } from "../context/CarsContext";
import PrimaryButton from "../components/PrimaryButton";

export default function Item() {
  const { id } = useParams();
  const { cars } = useContext(CarsContext);

  const car = cars.find((c) => c.id === Number(id));

  if (!car) {
    return (
      <div style={{ padding: "60px 20px", textAlign: "center", color: "#fff" }}>
        <h2>Автомобіль не знайдено</h2>
        <Link to="/catalog">
          <PrimaryButton>Повернутися до каталогу</PrimaryButton>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto", color: "#fff" }}>
      <Link to="/catalog" style={{ color: "#38bdf8", textDecoration: "none", display: "inline-block", marginBottom: "20px" }}>
        ← Назад до каталогу
      </Link>

      <div style={{ backgroundColor: "#111a2e", padding: "30px", borderRadius: "12px", border: "1px solid #1e293b" }}>
        <h1 style={{ marginTop: 0 }}>{car.title}</h1>
        <p style={{ fontSize: "24px", color: "#38bdf8", fontWeight: "bold" }}>{car.price} $</p>
        <p style={{ color: "#38bdf8", fontSize: "14px" }}>{car.specs}</p>
        <p style={{ lineHeight: "1.6", marginTop: "20px", color: "#cbd5e1" }}>{car.description}</p>
      </div>
    </div>
  );
}