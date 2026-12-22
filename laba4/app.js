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

let cars = [
  new Car(
    1,
    "Hyundai Venue",
    121,
    185,
    21000,
    "Компактний міський кросовер з економічним двигуном 1.6 л Smartstream."
  ),
  new Car(
    2,
    "Dodge Challenger SRT Hellcat",
    717,
    320,
    78000,
    "Американський маслкар з компресорним двигуном 6.2 л HEMI V8 та заднім приводом."
  ),
  new Car(
    3,
    "Audi RS7 Sportback",
    600,
    305,
    130000,
    "Преміальний спортивний ліфтбек із бітурбованим V8 4.0 л TFSI та повним приводом quattro."
  ),
new Car(
    4,
    "Toyota Supra A80",
    330,
    250,   
    85000,
    "Японське спортивне купе з легендарним 3.0-літровим рядним двигуном 2JZ-GTE та заднім приводом."
  ),
  new Car(
    5,
    "Honda S2000",
    240,
    240,
    42000,
    "Двомісний задньопривідний родстер із високообертовим атмосферним двигуном F20C та ідеальним розподілом ваги 50:50."
  )
];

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

function renderCards(items) {
  if (items.length === 0) {
    cardsContainer.innerHTML = "<p>Автомобілів за вашим запитом не знайдено.</p>";
    return;
  }

  cardsContainer.innerHTML = items
    .map(
      (car) => `
      <div class="card">
        <div>
          <h3>${car.brand}</h3>
          <p class="card-category">Потужність: ${car.power} к.с. | Макс. швидкість: ${car.maxSpeed} км/год</p>
          <p class="card-desc">${car.description}</p>
        </div>
        <div>
          <div class="card-info">${car.price.toLocaleString()} $</div>
          <button class="btn btn-edit" onclick="handleEditClick(${car.id})">Редагувати</button>
        </div>
      </div>
    `
    )
    .join("");
}

function getFilteredAndSortedCars() {
  const query = searchInput.value.toLowerCase().trim();
  const sortMode = sortSelect.value;

  let result = cars.filter((car) => {
    return (
      car.brand.toLowerCase().includes(query) ||
      car.description.toLowerCase().includes(query)
    );
  });

  if (sortMode === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortMode === "speed-desc") {
    result.sort((a, b) => b.maxSpeed - a.maxSpeed);
  } else if (sortMode === "power-desc") {
    result.sort((a, b) => b.power - a.power);
  }

  return result;
}

function updateView() {
  renderCards(getFilteredAndSortedCars());
}

calcTotalBtn.addEventListener("click", () => {
  const currentList = getFilteredAndSortedCars();
  const total = currentList.reduce((acc, curr) => acc + Number(curr.price), 0);
  totalPriceValue.textContent = total.toLocaleString();
  totalSummary.classList.remove("hidden");
});

searchInput.addEventListener("input", updateView);
sortSelect.addEventListener("change", updateView);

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
    carBrandInput.value = car.brand;
    carPowerInput.value = car.power;
    carSpeedInput.value = car.maxSpeed;
    carPriceInput.value = car.price;
    carDescInput.value = car.description;
  }

  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  modalOverlay.classList.add("hidden");
}

openCreateModalBtn.addEventListener("click", () => openModal("create"));
closeModalBtn.addEventListener("click", closeModal);
cancelBtn.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

window.handleEditClick = function (id) {
  const car = cars.find((c) => c.id === id);
  if (car) openModal("edit", car);
};

carForm.addEventListener("submit", (e) => {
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

  if (existingId) {
    const index = cars.findIndex((c) => c.id === Number(existingId));
    if (index !== -1) {
      cars[index] = new Car(Number(existingId), brand, power, maxSpeed, price, description);
    }
  } else {
    const newCar = new Car(Date.now(), brand, power, maxSpeed, price, description);
    cars.push(newCar);
  }

  closeModal();
  updateView();
});

function showError(msg) {
  modalError.textContent = msg;
  modalError.classList.remove("hidden");
}

updateView();