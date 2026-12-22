import React from "react";

export default function CardList({ cars }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
        justifyContent: "center",
        alignItems: "stretch",
        width: "100%"
      }}
    >
      {cars.map((car) => (
        <div
          key={car.id}
          style={{
            backgroundColor: "#111a2e",
            border: "1px solid #1e293b",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: "1 1 190px",
            minWidth: "190px",
            maxWidth: "260px",
            boxSizing: "border-box"
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 10px 0", fontSize: "18px", fontWeight: "bold" }}>
              {car.title}
            </h3>
            <p style={{ color: "#38bdf8", fontSize: "12px", margin: "0 0 12px 0", lineHeight: "1.4" }}>
              {car.specs}
            </p>
            <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: "1.5", margin: 0 }}>
              {car.description}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "20px"
            }}
          >
            <span style={{ fontSize: "18px", fontWeight: "bold", color: "#38bdf8" }}>
              {car.price} $
            </span>
            <button
              type="button"
              style={{
                padding: "8px 14px",
                backgroundColor: "#0284c7",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "13px"
              }}
            >
              Редагувати
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}