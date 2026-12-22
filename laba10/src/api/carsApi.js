import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

export const getCars = async ({ search = "", brand = "all" } = {}) => {
  const response = await api.get("/cars");
  let data = Array.isArray(response.data) ? response.data : [];

  if (brand && brand !== "all") {
    data = data.filter((car) =>
      (car.brand || car.title || "").toLowerCase().includes(brand.toLowerCase())
    );
  }

  if (search && search.trim() !== "") {
    const query = search.trim().toLowerCase();
    data = data.filter((car) =>
      (car.brand || car.title || "").toLowerCase().includes(query)
    );
  }

  return data;
};

export const getCarById = async (id) => {
  const response = await api.get(`/cars/${id}`);
  return response.data;
}; 