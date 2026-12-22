import { getAllCars, createCar, updateCar, deleteCar } from "./api.js";

class Car {
  constructor(id, brand, power, maxSpeed, price, description) {
    this.id = id;
    this.brand = brand;
    this.power = power;
    this.maxSpeed = maxSpeed;
    this.price = price;
    this.description = description;
  }
}

let cars = [];

const cardsContainer = document.getElementById("cards-container");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const calcTotalBtn = document.getElementById("calc-total-btn");
const totalSummary = document.getElementById("total-summary");
const totalPriceValue = document.getElementById("total-price-value");

const modalOverlay = document.getElementById("modal-overlay");
const modalTitle = document.getElementById("modal-title");
const carForm = document.getElementById("car-form");
const carIdInput = document.getElementById("car-id");
const carBrandInput = document.getElementById("car-brand");
const carPowerInput = document.getElementById("car-power");
const carSpeedInput = document.getElementById("car-speed");
const carPriceInput = document.getElementById("car-price");
const carDescInput = document.getElementById("car-desc");
const modalError = document.getElementById("modal-error");
const openCreateModalBtn = document.getElementById("open-create-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelBtn = document.getElementById("cancel-btn");

async function fetchAndRenderCars() {
  try {
    cars = await getAllCars();
    updateView();
  } catch (error) {
    console.error("Помилка завантаження даних:", error);
    showError("Не вдалося завантажити автомобілі з сервера.");
  }
}

function renderCards(items) {
  if (!items || items.length === 0) {
    cardsContainer.innerHTML = "<p>Автомобілів за вашим запитом не знайдено.</p>";
    return;
  }

  cardsContainer.innerHTML = items
    .map((car) => {
      const name = car.brand || car.title || "Без назви";
      const power = car.power || 0;
      const speed = car.maxSpeed || car.speed || 0;
      const desc = car.description || car.desc || "";
      const price = Number(car.price || 0).toLocaleString();

      return `
      <div class="card">
        <div>
          <h3>${name}</h3>
          <p class="card-category">Потужність: ${power} к.с. | Макс. швидкість: ${speed} км/год</p>
          <p class="card-desc">${desc}</p>
        </div>
        <div>
          <div class="card-info">${price} $</div>
          <button class="btn btn-edit" onclick="handleEditClick(${car.id})">Редагувати</button>
          <button class="btn btn-delete" onclick="handleDeleteClick(${car.id})">Видалити</button>
        </div>
      </div>
    `;
    })
    .join("");
}

function getFilteredAndSortedCars() {
  const query = (searchInput?.value || "").toLowerCase().trim();
  const sortMode = sortSelect?.value || "default";

  let result = cars.filter((car) => {
    const brand = (car.brand || car.title || "").toLowerCase();
    const description = (car.description || car.desc || "").toLowerCase();
    return brand.includes(query) || description.includes(query);
  });

  if (sortMode === "price-asc") {
    result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
  } else if (sortMode === "price-desc") {
    result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  } else if (sortMode === "speed-desc") {
    result.sort((a, b) => Number(b.maxSpeed || b.speed || 0) - Number(a.maxSpeed || a.speed || 0));
  } else if (sortMode === "power-desc") {
    result.sort((a, b) => Number(b.power || 0) - Number(a.power || 0));
  }

  return result;
}

function updateView() {
  renderCards(getFilteredAndSortedCars());
}

if (calcTotalBtn) {
  calcTotalBtn.addEventListener("click", () => {
    const currentList = getFilteredAndSortedCars();
    const total = currentList.reduce((acc, curr) => acc + Number(curr.price || 0), 0);
    totalPriceValue.textContent = total.toLocaleString();
    totalSummary.classList.remove("hidden");
  });
}

if (searchInput) searchInput.addEventListener("input", updateView);
if (sortSelect) sortSelect.addEventListener("change", updateView);

function openModal(mode, car = null) {
  modalError.classList.add("hidden");
  modalError.textContent = "";

  if (mode === "create") {
    modalTitle.textContent = "Додати автомобіль";
    carForm.reset();
    carIdInput.value = "";
  } else if (mode === "edit" && car) {
    modalTitle.textContent = "Редагувати автомобіль";
    carIdInput.value = car.id;
    carBrandInput.value = car.brand || car.title || "";
    carPowerInput.value = car.power || "";
    carSpeedInput.value = car.maxSpeed || car.speed || "";
    carPriceInput.value = car.price || "";
    carDescInput.value = car.description || car.desc || "";
  }

  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  modalOverlay.classList.add("hidden");
}

if (openCreateModalBtn) openCreateModalBtn.addEventListener("click", () => openModal("create"));
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

if (modalOverlay) {
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

window.handleEditClick = function (id) {
  const car = cars.find((c) => c.id === id);
  if (car) openModal("edit", car);
};

window.handleDeleteClick = async function (id) {
  if (confirm("Ви дійсно хочете видалити цей автомобіль?")) {
    try {
      await deleteCar(id);
      await fetchAndRenderCars();
    } catch (error) {
      console.error("Помилка видалення:", error);
      alert("Не вдалося видалити автомобіль.");
    }
  }
};

if (carForm) {
  carForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const brand = carBrandInput.value.trim();
    const power = Number(carPowerInput.value);
    const maxSpeed = Number(carSpeedInput.value);
    const price = Number(carPriceInput.value);
    const description = carDescInput.value.trim();
    const existingId = carIdInput.value;

    if (brand.length < 2) {
      showError("Марка автомобіля повинна містити мінімум 2 символи!");
      return;
    }
    if (power <= 0 || maxSpeed <= 0 || price <= 0) {
      showError("Потужність, швидкість та ціна повинні бути додатними числами!");
      return;
    }

    const payload = { brand, power, maxSpeed, price, description };

    try {
      if (existingId) {
        await updateCar(Number(existingId), payload);
      } else {
        await createCar(payload);
      }

      closeModal();
      await fetchAndRenderCars();
    } catch (error) {
      console.error("Помилка збереження:", error);
      showError("Помилка при збереженні даних на сервері.");
    }
  });
}

function showError(msg) {
  modalError.textContent = msg;
  modalError.classList.remove("hidden");
}

fetchAndRenderCars();