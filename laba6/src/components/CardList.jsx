import CardItem from "./CardItem";

export default function CardList({ cars }) {
  return (
    <section className="card-list-section" id="catalog">
      <h2>Наш автопарк</h2>
      <div className="card-grid">
        {cars.map((car) => (
          <CardItem key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}
