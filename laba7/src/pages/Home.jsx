import React from "react";
import Hero from "../components/Hero";
import CardList from "../components/CardList";

export default function Home({ cars }) {
  return (
    <main style={{ padding: "20px 24px", maxWidth: "1500px", margin: "0 auto", color: "#fff", width: "100%" }}>
      <Hero />
      <h2 style={{ marginTop: "30px", marginBottom: "20px" }}>Наш автопарк</h2>
      <CardList cars={cars} />
    </main>
  );
}