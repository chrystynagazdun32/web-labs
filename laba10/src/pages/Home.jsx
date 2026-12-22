import React, { useState, useContext } from "react";
import { CarsContext } from "../context/CarsContext";
import PrimaryButton from "../components/PrimaryButton";
import "./Home.css";

export default function Home() {
  const { cars } = useContext(CarsContext);
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>Знайдіть своє ідеальне авто</h1>
        <p>Найкраща добірка перевірених автомобілів із детальними характеристиками</p>
      </div>

      <h2 className="home-section-title">Наш автопарк</h2>

      <div className="home-grid">
        {cars.map((car) => (
          <div key={car.id} className="home-card">
            <div>
              <h3 className="home-card-title">{car.brand || car.title}</h3>
              <p className="home-card-specs">
                {car.power} к.с. • {car.maxSpeed} км/год
              </p>
              <p className="home-card-desc">{car.description}</p>
            </div>
            <div className="home-card-footer">
              <span className="home-card-price">{car.price} $</span>
              <PrimaryButton>Редагувати</PrimaryButton>
            </div>
          </div>
        ))}
      </div>

      <div className="home-btn-wrapper">
        <PrimaryButton onClick={() => setShowMore(!showMore)}>
          {showMore ? "Приховати" : "Переглянути більше"}
        </PrimaryButton>
      </div>

      {showMore ? (
        <div className="home-extra-info">
          <h3>Чому обирають FastCars Shop</h3>
          <p>
            Усі автомобілі перевірені та готові до огляду й купівлі.
          </p>
        </div>
      ) : null}
    </div>
  );
}