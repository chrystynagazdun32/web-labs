import React, { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { CarsContext } from "../context/CarsContext";
import { addToCart } from "../redux/actions";
import PrimaryButton from "../components/PrimaryButton";

const COLORS = ["Чорний", "Білий", "Сірий", "Синій", "Червоний"];

export default function Item() {
  const { id } = useParams();
  const { cars } = useContext(CarsContext);
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const [color, setColor] = useState(COLORS[0]);
  const [quantity, setQuantity] = useState(1);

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

  const handleAddToCart = () => {
    const qty = Math.max(1, Number(quantity) || 1);
    dispatch(addToCart({ ...car, color, quantity: qty }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto", color: "#fff" }}>
      <Link
        to="/catalog"
        style={{ color: "#38bdf8", textDecoration: "none", display: "inline-block", marginBottom: "20px" }}
      >
        ← Назад до каталогу
      </Link>

      <div
        style={{
          backgroundColor: "#111a2e",
          padding: "30px",
          borderRadius: "12px",
          border: "1px solid #1e293b",
        }}
      >
        <h1 style={{ marginTop: 0 }}>{car.brand || car.title}</h1>
        <p style={{ fontSize: "24px", color: "#38bdf8", fontWeight: "bold" }}>
          {car.price} $
        </p>
        <p style={{ color: "#38bdf8", fontSize: "14px" }}>
          {car.power && car.maxSpeed
            ? `${car.power} к.с. • ${car.maxSpeed} км/год`
            : car.specs}
        </p>
        <p style={{ lineHeight: "1.6", marginTop: "20px", color: "#cbd5e1" }}>
          {car.description}
        </p>

        <div style={{ marginTop: "20px", display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center" }}>
          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px" }}>
            Колір:
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                backgroundColor: "#0f172a",
                color: "#fff",
                border: "1px solid #334155",
              }}
            >
              {COLORS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px" }}>
            Кількість:
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              style={{
                width: "90px",
                padding: "8px 12px",
                borderRadius: "8px",
                backgroundColor: "#0f172a",
                color: "#fff",
                border: "1px solid #334155",
              }}
            />
          </label>
        </div>

        <div style={{ marginTop: "24px", display: "flex", gap: "12px", alignItems: "center" }}>
          <PrimaryButton onClick={handleAddToCart}>
            {added ? "Додано до кошика ✓" : "Додати до кошика"}
          </PrimaryButton>
          <Link to="/cart" style={{ color: "#38bdf8", textDecoration: "none" }}>
            Перейти до кошика →
          </Link>
        </div>
      </div>
    </div>
  );
}