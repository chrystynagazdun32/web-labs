export default function CardItem({ car }) {
  return (
    <div className="card-item">
      <div className="card-body">
        <h3>{car.title}</h3>
        <p className="card-specs" style={{ color: "#38bdf8", fontSize: "13px", marginBottom: "8px" }}>
          {car.specs}
        </p>
        <p className="card-desc">{car.description}</p>
        <div className="card-footer">
          <span className="card-price">{car.price} $</span>
          <button className="card-btn">Редагувати</button>
        </div>
      </div>
    </div>
  );
}