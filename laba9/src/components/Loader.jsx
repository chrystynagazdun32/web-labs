import React from "react";
import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader-wrapper" aria-label="Завантаження">
      <div className="loader-spinner" />
    </div>
  );
}