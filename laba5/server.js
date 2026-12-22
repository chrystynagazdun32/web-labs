const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let cars = [
  {
    id: 1,
    brand: "Hyundai Venue",
    power: 121,
    maxSpeed: 185,
    price: 21000,
    description: "Компактний міський кросовер з економічним двигуном 1.6 л Smartstream."
  },
  {
    id: 2,
    brand: "Dodge Challenger SRT Hellcat",
    power: 717,
    maxSpeed: 320,
    price: 78000,
    description: "Американський маслкар з компресорним двигуном 6.2 л HEMI V8 та заднім приводом."
  },
  {
    id: 3,
    brand: "Audi RS7 Sportback",
    power: 600,
    maxSpeed: 305,
    price: 130000,
    description: "Преміальний спортивний ліфтбек із бітурбованим V8 4.0 л TFSI та повним приводом quattro."
  },
  {
    id: 4,
    brand: "Toyota Supra A80",
    power: 330,
    maxSpeed: 250,
    price: 85000,
    description: "Японське спортивне купе з легендарним 3.0-літровим рядним двигуном 2JZ-GTE та заднім приводом."
  },
  {
    id: 5,
    brand: "Honda S2000",
    power: 240,
    maxSpeed: 240,
    price: 42000,
    description: "Двомісний задньопривідний родстер із високообертовим атмосферним двигуном F20C та ідеальним розподілом ваги 50:50."
  }
];

app.get("/cars", (req, res) => {
  res.json(cars);
});

app.post("/cars", (req, res) => {
  const newCar = {
    id: Date.now(),
    brand: req.body.brand || req.body.title || "Без назви",
    power: Number(req.body.power) || 0,
    maxSpeed: Number(req.body.maxSpeed || req.body.speed) || 0,
    price: Number(req.body.price) || 0,
    description: req.body.description || req.body.desc || ""
  };
  cars.push(newCar);
  res.status(201).json(newCar);
});

app.put("/cars/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = cars.findIndex((car) => car.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Автомобіль не знайдено" });
  }

  cars[index] = {
    id: id,
    brand: req.body.brand || req.body.title || cars[index].brand,
    power: req.body.power !== undefined ? Number(req.body.power) : cars[index].power,
    maxSpeed: req.body.maxSpeed !== undefined ? Number(req.body.maxSpeed) : (req.body.speed !== undefined ? Number(req.body.speed) : cars[index].maxSpeed),
    price: req.body.price !== undefined ? Number(req.body.price) : cars[index].price,
    description: req.body.description !== undefined ? req.body.description : (req.body.desc !== undefined ? req.body.desc : cars[index].description)
  };

  res.json(cars[index]);
});

app.delete("/cars/:id", (req, res) => {
  const id = Number(req.params.id);
  cars = cars.filter((car) => car.id !== id);
  res.json({ message: "Автомобіль видалено", id });
});

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Сервер успішно працює на http://localhost:${PORT}`);
});