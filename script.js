// LapCompare - a simple laptop comparison project

// Laptop details used by the website. Prices and specifications are sample data.
const laptops = [
  {id:1,brand:"Apple",name:"MacBook Air M2",processor:"Apple M2",ram:8,storage:256,gpu:"Integrated 8-core",display:"13.6 inch Retina",battery:18,weight:1.24,price:99900,type:"Student",os:"macOS"},
  {id:2,brand:"Apple",name:"MacBook Air M3",processor:"Apple M3",ram:16,storage:512,gpu:"Integrated 10-core",display:"13.6 inch Retina",battery:18,weight:1.24,price:124900,type:"Student",os:"macOS"},
  {id:3,brand:"Apple",name:"MacBook Pro 14",processor:"Apple M3 Pro",ram:18,storage:512,gpu:"18-core GPU",display:"14.2 inch Liquid Retina",battery:17,weight:1.61,price:199900,type:"Creator",os:"macOS"},
  {id:4,brand:"Dell",name:"Inspiron 15",processor:"Intel Core i5-1335U",ram:16,storage:512,gpu:"Intel Iris Xe",display:"15.6 inch FHD",battery:8,weight:1.65,price:58990,type:"Student",os:"Windows 11"},
  {id:5,brand:"Dell",name:"XPS 13",processor:"Intel Core Ultra 7",ram:16,storage:512,gpu:"Intel Arc",display:"13.4 inch FHD+",battery:12,weight:1.19,price:129990,type:"Business",os:"Windows 11"},
  {id:6,brand:"Dell",name:"G15 Gaming",processor:"Intel Core i7-13650HX",ram:16,storage:512,gpu:"RTX 4050 6GB",display:"15.6 inch 165Hz",battery:6,weight:2.81,price:109990,type:"Gaming",os:"Windows 11"},
  {id:7,brand:"HP",name:"Pavilion 14",processor:"Intel Core i5-1335U",ram:16,storage:512,gpu:"Intel Iris Xe",display:"14 inch FHD",battery:9,weight:1.41,price:64990,type:"Student",os:"Windows 11"},
  {id:8,brand:"HP",name:"Victus 15",processor:"AMD Ryzen 5 8645HS",ram:16,storage:512,gpu:"RTX 4050 6GB",display:"15.6 inch 144Hz",battery:7,weight:2.29,price:84990,type:"Gaming",os:"Windows 11"},
  {id:9,brand:"HP",name:"Spectre x360",processor:"Intel Core Ultra 7",ram:16,storage:1024,gpu:"Intel Arc",display:"14 inch OLED",battery:13,weight:1.44,price:149990,type:"Business",os:"Windows 11"},
  {id:10,brand:"Lenovo",name:"IdeaPad Slim 3",processor:"AMD Ryzen 5 7520U",ram:8,storage:512,gpu:"Radeon 610M",display:"15.6 inch FHD",battery:8,weight:1.62,price:42990,type:"Student",os:"Windows 11"},
  {id:11,brand:"Lenovo",name:"IdeaPad Slim 5",processor:"Intel Core i5-13420H",ram:16,storage:512,gpu:"Intel UHD",display:"14 inch WUXGA",battery:10,weight:1.46,price:69990,type:"Student",os:"Windows 11"},
  {id:12,brand:"Lenovo",name:"ThinkPad E14",processor:"AMD Ryzen 7 7730U",ram:16,storage:512,gpu:"Radeon Graphics",display:"14 inch FHD",battery:11,weight:1.41,price:79990,type:"Business",os:"Windows 11"},
  {id:13,brand:"Lenovo",name:"LOQ 15",processor:"Intel Core i5-12450HX",ram:16,storage:512,gpu:"RTX 3050 6GB",display:"15.6 inch 144Hz",battery:6,weight:2.4,price:74990,type:"Gaming",os:"Windows 11"},
  {id:14,brand:"Lenovo",name:"Legion 5",processor:"AMD Ryzen 7 8845HS",ram:16,storage:1024,gpu:"RTX 4060 8GB",display:"16 inch 165Hz",battery:7,weight:2.3,price:139990,type:"Gaming",os:"Windows 11"},
  {id:15,brand:"ASUS",name:"Vivobook 15",processor:"Intel Core i5-1235U",ram:16,storage:512,gpu:"Intel Iris Xe",display:"15.6 inch FHD",battery:8,weight:1.7,price:56990,type:"Student",os:"Windows 11"},
  {id:16,brand:"ASUS",name:"Zenbook 14 OLED",processor:"Intel Core Ultra 5",ram:16,storage:512,gpu:"Intel Arc",display:"14 inch OLED",battery:14,weight:1.2,price:99990,type:"Business",os:"Windows 11"},
  {id:17,brand:"ASUS",name:"TUF Gaming A15",processor:"AMD Ryzen 7 7735HS",ram:16,storage:512,gpu:"RTX 4060 8GB",display:"15.6 inch 144Hz",battery:8,weight:2.2,price:109990,type:"Gaming",os:"Windows 11"},
  {id:18,brand:"ASUS",name:"ROG Zephyrus G14",processor:"AMD Ryzen 9 8945HS",ram:32,storage:1024,gpu:"RTX 4070 8GB",display:"14 inch OLED 120Hz",battery:9,weight:1.5,price:189990,type:"Gaming",os:"Windows 11"},
  {id:19,brand:"Acer",name:"Aspire 5",processor:"Intel Core i5-12450H",ram:16,storage:512,gpu:"Intel UHD",display:"15.6 inch FHD",battery:7,weight:1.8,price:52990,type:"Student",os:"Windows 11"},
  {id:20,brand:"Acer",name:"Swift Go 14",processor:"Intel Core Ultra 5",ram:16,storage:512,gpu:"Intel Arc",display:"14 inch OLED",battery:12,weight:1.32,price:79990,type:"Student",os:"Windows 11"},
  {id:21,brand:"Acer",name:"Nitro V 15",processor:"Intel Core i5-13420H",ram:16,storage:512,gpu:"RTX 4050 6GB",display:"15.6 inch 144Hz",battery:6,weight:2.1,price:84990,type:"Gaming",os:"Windows 11"},
  {id:22,brand:"Acer",name:"Predator Helios Neo",processor:"Intel Core i7-14700HX",ram:16,storage:1024,gpu:"RTX 4060 8GB",display:"16 inch 165Hz",battery:5,weight:2.6,price:139990,type:"Gaming",os:"Windows 11"},
  {id:23,brand:"MSI",name:"Modern 14",processor:"Intel Core i5-1235U",ram:16,storage:512,gpu:"Intel Iris Xe",display:"14 inch FHD",battery:7,weight:1.4,price:57990,type:"Student",os:"Windows 11"},
  {id:24,brand:"MSI",name:"Thin 15",processor:"Intel Core i7-13620H",ram:16,storage:512,gpu:"RTX 4050 6GB",display:"15.6 inch 144Hz",battery:5,weight:1.86,price:89990,type:"Gaming",os:"Windows 11"},
  {id:25,brand:"MSI",name:"Katana 17",processor:"Intel Core i7-13620H",ram:16,storage:1024,gpu:"RTX 4060 8GB",display:"17.3 inch 144Hz",battery:5,weight:2.6,price:119990,type:"Gaming",os:"Windows 11"},
  {id:26,brand:"Samsung",name:"Galaxy Book4",processor:"Intel Core 5 120U",ram:16,storage:512,gpu:"Intel Graphics",display:"15.6 inch FHD",battery:12,weight:1.55,price:69990,type:"Business",os:"Windows 11"},
  {id:27,brand:"Samsung",name:"Galaxy Book4 Pro",processor:"Intel Core Ultra 7",ram:16,storage:512,gpu:"Intel Arc",display:"14 inch AMOLED",battery:16,weight:1.23,price:139990,type:"Creator",os:"Windows 11"},
  {id:28,brand:"Microsoft",name:"Surface Laptop 6",processor:"Intel Core Ultra 5",ram:16,storage:512,gpu:"Intel Arc",display:"13.5 inch PixelSense",battery:13,weight:1.38,price:139990,type:"Business",os:"Windows 11"},
  {id:29,brand:"LG",name:"Gram 14",processor:"Intel Core Ultra 5",ram:16,storage:512,gpu:"Intel Arc",display:"14 inch WUXGA",battery:18,weight:0.99,price:119990,type:"Business",os:"Windows 11"},
  {id:30,brand:"Huawei",name:"MateBook D 16",processor:"Intel Core i5-12450H",ram:16,storage:512,gpu:"Intel UHD",display:"16 inch FHD+",battery:9,weight:1.7,price:69990,type:"Student",os:"Windows 11"}
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const typeFilter = document.getElementById("typeFilter");
const sortFilter = document.getElementById("sortFilter");
let selectedLaptops = [];
let favorites = JSON.parse(localStorage.getItem("lapcompareFavorites") || "[]");

function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

// A simple score to help compare laptops. It is only an estimate, not a benchmark.
function getScore(laptop) {
  let score = laptop.ram * 1.4 + laptop.storage * 0.025 + laptop.battery * 1.1;
  if (laptop.gpu.includes("RTX 4070")) score += 30;
  else if (laptop.gpu.includes("RTX 4060")) score += 24;
  else if (laptop.gpu.includes("RTX 4050")) score += 18;
  else if (laptop.gpu.includes("RTX 3050")) score += 12;
  if (laptop.processor.includes("Ultra 7") || laptop.processor.includes("Ryzen 9") || laptop.processor.includes("M3 Pro")) score += 15;
  else if (laptop.processor.includes("i7") || laptop.processor.includes("Ryzen 7") || laptop.processor.includes("M3")) score += 10;
  else if (laptop.processor.includes("i5") || laptop.processor.includes("Ryzen 5") || laptop.processor.includes("M2")) score += 5;
  return Math.min(99, Math.round(score));
}

function loadBrandOptions() {
  const brands = [...new Set(laptops.map(laptop => laptop.brand))].sort();
  brands.forEach(brand => {
    const option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;
    brandFilter.appendChild(option);
  });
}

function showLaptops() {
  let filtered = laptops.filter(laptop => {
    const searchText = (laptop.name + " " + laptop.brand + " " + laptop.processor).toLowerCase();
    const matchesSearch = searchText.includes(searchInput.value.toLowerCase());
    const matchesBrand = brandFilter.value === "All" || laptop.brand === brandFilter.value;
    const matchesType = typeFilter.value === "All" || laptop.type === typeFilter.value;
    return matchesSearch && matchesBrand && matchesType;
  });

  if (sortFilter.value === "low") filtered.sort((a,b) => a.price - b.price);
  if (sortFilter.value === "high") filtered.sort((a,b) => b.price - a.price);
  if (sortFilter.value === "score") filtered.sort((a,b) => getScore(b) - getScore(a));

  productGrid.innerHTML = "";
  document.getElementById("visibleCount").textContent = filtered.length;

  filtered.forEach(laptop => {
    const isFavorite = favorites.includes(laptop.id);
    const isSelected = selectedLaptops.includes(laptop.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="card-top">
        <span class="brand-label">${laptop.brand.toUpperCase()} · ${laptop.type.toUpperCase()}</span>
        <button class="heart-button ${isFavorite ? "active" : ""}" title="Save favourite" aria-label="Save ${laptop.name}">${isFavorite ? "♥" : "♡"}</button>
      </div>
      <div class="product-art"><div class="mini-laptop"><div class="mini-screen">LAPCOMPARE</div><div class="mini-base"></div></div></div>
      <h3>${laptop.name}</h3>
      <p class="product-desc">${laptop.processor}</p>
      <div class="spec-pills"><span>${laptop.ram}GB RAM</span><span>${laptop.storage >= 1024 ? laptop.storage + "TB" : laptop.storage + "GB"} SSD</span><span>${laptop.gpu}</span></div>
      <div class="card-bottom"><strong class="price">${formatPrice(laptop.price)}</strong><span class="score">★ ${getScore(laptop)}/100 score</span></div>
      <div class="card-actions"><button class="add-button ${isSelected ? "added" : ""}">${isSelected ? "✓ Added to compare" : "+ Compare"}</button><button class="details-button">Quick details</button></div>`;
    card.querySelector(".heart-button").addEventListener("click", () => toggleFavorite(laptop.id));
    card.querySelector(".add-button").addEventListener("click", () => toggleCompare(laptop.id));
    card.querySelector(".details-button").addEventListener("click", () => showDetails(laptop));
    productGrid.appendChild(card);
  });

  document.getElementById("emptyState").hidden = filtered.length !== 0;
}

function toggleFavorite(id) {
  if (favorites.includes(id)) favorites = favorites.filter(item => item !== id);
  else favorites.push(id);
  localStorage.setItem("lapcompareFavorites", JSON.stringify(favorites));
  showLaptops();
}

function toggleCompare(id) {
  if (selectedLaptops.includes(id)) {
    selectedLaptops = selectedLaptops.filter(item => item !== id);
  } else if (selectedLaptops.length < 3) {
    selectedLaptops.push(id);
  } else {
    alert("You can compare a maximum of 3 laptops at a time.");
    return;
  }
  showLaptops();
  showComparison();
}

function showDetails(laptop) {
  alert(
    laptop.name + "\n\nBrand: " + laptop.brand +
    "\nProcessor: " + laptop.processor +
    "\nRAM: " + laptop.ram + "GB" +
    "\nStorage: " + laptop.storage + (laptop.storage >= 1024 ? "TB" : "GB") +
    "\nGraphics: " + laptop.gpu +
    "\nDisplay: " + laptop.display +
    "\nBattery estimate: " + laptop.battery + " hours" +
    "\nWeight: " + laptop.weight + " kg" +
    "\nOperating system: " + laptop.os +
    "\nPrice: " + formatPrice(laptop.price)
  );
}

function showComparison() {
  const chosen = selectedLaptops.map(id => laptops.find(laptop => laptop.id === id));
  const empty = document.getElementById("compareEmpty");
  const tableWrap = document.getElementById("comparisonArea");
  const winnerBox = document.getElementById("winnerBox");
  const picker = document.getElementById("comparePicker");

  picker.innerHTML = chosen.map(laptop => `<span class="picker-chip">${laptop.brand} ${laptop.name}</span>`).join("");
  if (chosen.length < 2) {
    empty.hidden = false;
    tableWrap.hidden = true;
    winnerBox.hidden = true;
    return;
  }

  empty.hidden = true;
  tableWrap.hidden = false;
  winnerBox.hidden = false;

  const rows = [
    ["Brand", laptop => laptop.brand],
    ["Processor", laptop => laptop.processor],
    ["RAM", laptop => laptop.ram + " GB"],
    ["Storage", laptop => laptop.storage >= 1024 ? laptop.storage + " TB SSD" : laptop.storage + " GB SSD"],
    ["Graphics", laptop => laptop.gpu],
    ["Display", laptop => laptop.display],
    ["Battery estimate", laptop => laptop.battery + " hours"],
    ["Weight", laptop => laptop.weight + " kg"],
    ["Operating system", laptop => laptop.os],
    ["Price", laptop => formatPrice(laptop.price)],
    ["Estimated score", laptop => getScore(laptop) + " / 100"]
  ];

  document.getElementById("compareHead").innerHTML =
    "<tr><th>SPECIFICATION</th>" + chosen.map(laptop => `<th>${laptop.name}</th>`).join("") + "</tr>";

  document.getElementById("compareBody").innerHTML = rows.map(row => {
    const values = chosen.map(row[1]);
    let bestIndex = -1;
    if (row[0] === "RAM" || row[0] === "Storage" || row[0] === "Battery estimate" || row[0] === "Estimated score") {
      bestIndex = values.indexOf(Math.max(...chosen.map(laptop => {
        if (row[0] === "RAM") return laptop.ram;
        if (row[0] === "Storage") return laptop.storage;
        if (row[0] === "Battery estimate") return laptop.battery;
        return getScore(laptop);
      })));
    }
    if (row[0] === "Weight") {
      const lightest = Math.min(...chosen.map(laptop => laptop.weight));
      bestIndex = chosen.findIndex(laptop => laptop.weight === lightest);
    }
    if (row[0] === "Price") {
      const cheapest = Math.min(...chosen.map(laptop => laptop.price));
      bestIndex = chosen.findIndex(laptop => laptop.price === cheapest);
    }
    return `<tr><td>${row[0]}</td>${values.map((value,index) => `<td class="${index === bestIndex ? "best-cell" : ""}">${value}${index === bestIndex ? " ★" : ""}</td>`).join("")}</tr>`;
  }).join("");

  const winner = chosen.reduce((best, laptop) => getScore(laptop) > getScore(best) ? laptop : best);
  winnerBox.innerHTML = `<strong>✦ Highest estimated score: ${winner.name}</strong><br>${winner.name} has the highest estimated score among your selected laptops (${getScore(winner)}/100). Choose based on your budget and actual needs too.`;
}

document.getElementById("clearCompare").addEventListener("click", () => {
  selectedLaptops = [];
  showLaptops();
  showComparison();
});

document.getElementById("clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  brandFilter.value = "All";
  typeFilter.value = "All";
  sortFilter.value = "featured";
  showLaptops();
});

[searchInput, brandFilter, typeFilter, sortFilter].forEach(control => {
  control.addEventListener("input", showLaptops);
  control.addEventListener("change", showLaptops);
});

document.getElementById("findLaptop").addEventListener("click", () => {
  const purpose = document.getElementById("purposeSelect").value;
  const budget = Number(document.getElementById("budgetSelect").value);
  const suitable = laptops.filter(laptop => laptop.type === purpose && laptop.price <= budget);
  const result = document.getElementById("recommendationResult");

  if (suitable.length === 0) {
    result.textContent = "No matching model found in this budget. Try increasing your budget or choosing another use.";
    return;
  }

  // For this simple finder, choose the highest estimated score within the selected budget.
  suitable.sort((a,b) => getScore(b) - getScore(a));
  const pick = suitable[0];
  result.innerHTML = `<strong>Our suggestion: ${pick.name}</strong><br>${pick.processor} · ${pick.ram}GB RAM · ${pick.gpu}<br>Approx. sample price: <strong>${formatPrice(pick.price)}</strong><br>Estimated score: ${getScore(pick)}/100. Compare it with other models before deciding.`;
});

loadBrandOptions();
showLaptops();
showComparison();
document.getElementById("modelCount").textContent = laptops.length + "+";
