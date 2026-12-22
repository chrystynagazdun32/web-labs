import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const totalCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        backgroundColor: "#070d1d",
        borderBottom: "1px solid #1e293b",
      }}
    >
      <h2 style={{ margin: 0, color: "#38bdf8" }}>
        <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
          FastCars Shop
        </Link>
      </h2>
      <nav style={{ display: "flex", gap: "25px" }}>
        <Link to="/" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "16px" }}>
          Головна
        </Link>
        <Link to="/catalog" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "16px" }}>
          Каталог
        </Link>
        <Link to="/cart" style={{ color: "#38bdf8", textDecoration: "none", fontSize: "16px" }}>
          Кошик ({totalCount})
        </Link>
      </nav>
    </header>
  );
}