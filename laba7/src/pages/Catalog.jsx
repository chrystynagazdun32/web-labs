import React from "react";
import Select from "../components/Select";
import PrimaryButton from "../components/PrimaryButton";

export default function Catalog({ cars }) {
  const brandOptions = [
    { value: "all", label: "Усі марки" },
    { value: "Hyundai", label: "Hyundai" },
    { value: "Dodge", label: "Dodge" },
    { value: "Audi", label: "Audi" },
    { value: "Toyota", label: "Toyota" },
    { value: "Honda", label: "Honda" }
  ];

  return (
    <div style={{ padding: "30px 40px", maxWidth: "1400px", margin: "0 auto", color: "#fff" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Каталог автомобілів</h1>

      <div style={{ display: "flex", gap: "15px", marginBottom: "30px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Пошук авто..."
          style={{
            padding: "10px 14px",
            borderRadius: "6px",
            border: "1px solid #1e293b",
            background: "#111a2e",
            color: "#fff",
            minWidth: "260px"
          }}
        />
        <Select options={brandOptions} value="all" onChange={() => {}} />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          alignItems: "stretch"
        }}
      >
        {cars.map((car) => (
          <div
            key={car.id}
            style={{
              backgroundColor: "#111a2e",
              border: "1px solid #1e293b",
              borderRadius: "12px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: "1 1 240px",
              minWidth: "220px",
              maxWidth: "320px",
              boxSizing: "border-box"
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 12px 0", fontSize: "20px" }}>{car.title}</h3>
              <p style={{ color: "#38bdf8", fontSize: "13px", margin: "0 0 14px 0" }}>{car.specs}</p>
              <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: "1.5", margin: 0 }}>
                {car.description}
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px" }}>
              <span style={{ fontSize: "20px", fontWeight: "bold", color: "#38bdf8" }}>{car.price} $</span>
              <PrimaryButton>Детальніше</PrimaryButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}