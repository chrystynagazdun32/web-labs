import React from "react";

export default function Select({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{
        padding: "9px 12px",
        borderRadius: "6px",
        border: "1px solid #1e293b",
        backgroundColor: "#111a2e",
        color: "#ffffff",
        fontSize: "14px",
        cursor: "pointer"
      }}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} style={{ background: "#0b1329", color: "#fff" }}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}