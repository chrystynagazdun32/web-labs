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

const cars = [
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

function renderCards(items) {
  if (items.length === 0) {
    cardsContainer.innerHTML = "<p>Автомобілів не знайдено.</p>";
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

updateView();