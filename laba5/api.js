const BASE_URL = "http://localhost:5000/cars";

export async function getAllCars() {
  const res = await fetch(BASE_URL);
  return await res.json();
}

export async function createCar(carData) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(carData)
  });
  return await res.json();
}

export async function updateCar(id, carData) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(carData)
  });
  return await res.json();
}

export async function deleteCar(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
  return await res.json();
}

async function loadCars() {
  const res = await fetch("http://localhost:5000/cars");
  const data = await res.json();
  console.log(data);
}
loadCars();
