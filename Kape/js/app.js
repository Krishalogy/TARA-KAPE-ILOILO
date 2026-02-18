function renderCoffeeShops(data) {
  const container = document.getElementById("shop-list");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>No coffee shops found.</p>";
    return;
  }

  data.forEach(shop => {
    container.innerHTML += `
      <div class="card">
        <img src="${shop.image}" alt="${shop.name}">
        <h3>${shop.name}</h3>
        <p>${shop.location}</p>
      </div>
    `;
  });
}
function renderCoffeeBeans() {
  const container = document.getElementById("bean-list");
  if (!container) return;

  container.innerHTML = "";

  coffeeBeans.forEach(bean => {
    container.innerHTML += `
      <div class="card">
        <img src="${bean.image}" alt="${bean.name}">
        <h3>${bean.name}</h3>
      </div>
    `;
  });
}

function applyFilters() {
  const searchValue = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const locationValue = document
    .getElementById("locationFilter")
    .value;

  const filteredData = coffeeShops.filter(shop => {
    const matchesName =
      shop.name.toLowerCase().includes(searchValue);

    const matchesLocation =
      locationValue === "" ||
      shop.location.startsWith(locationValue);

    return matchesName && matchesLocation;
  });

  renderCoffeeShops(filteredData);
}

