import React, { createContext, useState, useEffect, useCallback } from "react";
import { getCars } from "../api/carsApi";

export const CarsContext = createContext();

export function CarsProvider({ children }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCars = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCars(filters);
      setCars(data);
    } catch (err) {
      setError("Не вдалося завантажити дані з сервера");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  return (
    <CarsContext.Provider value={{ cars, loading, error, fetchCars }}>
      {children}
    </CarsContext.Provider>
  );
}