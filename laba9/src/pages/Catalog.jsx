import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CarsContext } from "../context/CarsContext";
import Select from "../components/Select";
import PrimaryButton from "../components/PrimaryButton";
import Loader from "../components/Loader";
import "./Catalog.css";

export default function Catalog() {
  const { cars, loading, error, fetchCars } = useContext(CarsContext);
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");

  const brandOptions = [
    { value: "all", label: "Усі марки" },
    { value: "Hyundai", label: "Hyundai" },
    { value: "Dodge", label: "Dodge" },
    { value: "Audi", label: "Audi" },
    { value: "Toyota", label: "Toyota" },
    { value: "Honda", label: "Honda" },
  ];

  useEffect(() => {
    fetchCars({ search, brand: selectedBrand });
  }, [search, selectedBrand, fetchCars]);

  return (
    <div className="catalog-page">
      <h1 className="catalog-title">Каталог автомобілів</h1>

      <div className="catalog-filters">
        <input
          type="text"
          placeholder="Пошук авто..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="catalog-search"
        />
        <Select
          options={brandOptions}
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        />
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="catalog-error">{error}</p>
      ) : (
        <div className="catalog-grid">
          {cars.map((car) => (
            <div key={car.id} className="car-card">
              <div>
                <h3 className="car-card__title">{car.brand || car.title}</h3>
                <p className="car-card__specs">
                  {car.power} к.с. • {car.maxSpeed} км/год
                </p>
                <p className="car-card__desc">{car.description}</p>
              </div>
              <div className="car-card__footer">
                <span className="car-card__price">{car.price} $</span>
                <Link to={`/catalog/${car.id}`}>
                  <PrimaryButton>Детальніше</PrimaryButton>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}