
"use strict";

// ==========================================
// GIRGIIR PHASE 7 - FUEL MANAGEMENT
// ==========================================

// 1. LOAD FUEL RECORDS

function loadGirgiirFuel() {
    try {
        const saved = localStorage.getItem("girgiirFuel");

        if (saved === null) return [];

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed : [];

    } catch (error) {
        console.error("Fuel loading error:", error);
        return [];
    }
}

let girgiirFuelRecords = loadGirgiirFuel();

// 2. SAVE FUEL RECORDS

function saveGirgiirFuel() {
    try {
        localStorage.setItem(
            "girgiirFuel",
            JSON.stringify(girgiirFuelRecords)
        );

        return true;

    } catch (error) {
        console.error("Fuel saving error:", error);
        alert("Unable to save fuel records.");
        return false;
    }
}

// 3. FORMAT KENYAN CURRENCY

function formatFuelMoney(amount) {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 2
    }).format(amount);
}

// 4. GET LOCAL DATE

function getFuelLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// 5. LOAD VEHICLES

function getFuelVehicles() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("girgiirVehicles")
        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {
        console.error("Vehicle loading error:", error);
        return [];
    }
}

// 6. CREATE FUEL PAGE

const fuelPage = document.createElement("section");

fuelPage.id = "fuelPage";
fuelPage.className = "fuel-page";
fuelPage.hidden = true;

fuelPage.innerHTML = `

    <div class="fuel-header">
        <div>
            <h1>Fuel Management</h1>
            <p>Monitor fuel purchases and vehicle consumption.</p>
        </div>
    </div>

    <!-- FUEL STATISTICS -->

    <div class="fuel-statistics">

        <article class="fuel-stat-card">
            <span>Total Fuel Purchased</span>
            <h2 id="fuelTotalLitres">0 L</h2>
        </article>

        <article class="fuel-stat-card">
            <span>Total Fuel Cost</span>
            <h2 id="fuelTotalCost">KES 0</h2>
        </article>

        <article class="fuel-stat-card">
            <span>Average Fuel Price</span>
            <h2 id="fuelAveragePrice">KES 0/L</h2>
        </article>

        <article class="fuel-stat-card">
            <span>Fuel Records</span>
            <h2 id="fuelRecordCount">0</h2>
        </article>

    </div>

    <!-- RECORD FUEL -->

    <section class="content-panel fuel-form-panel">

        <div class="panel-heading">
            <div>
                <h2>Record Fuel Purchase</h2>
                <p>Enter the vehicle and fuel purchase details.</p>
            </div>
        </div>

        <form id="fuelForm">

            <div class="fuel-form-grid">

                <div>
                    <label for="fuelVehicle">Vehicle</label>

                    <select id="fuelVehicle" required>
                        <option value="">Select vehicle</option>
                    </select>
                </div>

                <div>
                    <label for="fuelDriver">Driver</label>

                    <input type="text"
                        id="fuelDriver"
                        readonly
                        placeholder="Vehicle driver">
                </div>

                <div>
                    <label for="fuelLitres">Fuel Quantity (Litres)</label>

                    <input type="number"
                        id="fuelLitres"
                        min="0.01"
                        step="0.01"
                        required
                        placeholder="Enter litres">
                </div>

                <div>
                    <label for="fuelPrice">Price per Litre (KES)</label>

                    <input type="number"
                        id="fuelPrice"
                        min="0.01"
                        step="0.01"
                        required
                        placeholder="Enter price">
                </div>

                <div>
                    <label for="fuelTotal">Total Cost (KES)</label>

                    <input type="number"
                        id="fuelTotal"
                        readonly
                        placeholder="Automatic calculation">
                </div>

                <div>
                    <label for="fuelOdometer">Odometer Reading (KM)</label>

                    <input type="number"
                        id="fuelOdometer"
                        min="0"
                        step="0.1"
                        required
                        placeholder="Current odometer">
                </div>

                <div>
                    <label for="fuelStation">Fuel Station</label>

                    <input type="text"
                        id="fuelStation"
                        required
                        placeholder="Station name">
                </div>

                <div>
                    <label for="fuelDate">Purchase Date</label>

                    <input type="date"
                        id="fuelDate"
                        required>
                </div>

                <div>
                    <label for="fuelReceipt">Receipt Reference</label>

                    <input type="text"
                        id="fuelReceipt"
                        placeholder="Receipt number">
                </div>

            </div>

            <button type="submit" class="primary-button">
                Save Fuel Record
            </button>

        </form>

    </section>

    <!-- VEHICLE FUEL PERFORMANCE -->

    <section class="content-panel fuel-performance-panel">

        <div class="panel-heading">
            <div>
                <h2>Vehicle Fuel Performance</h2>
                <p>Fuel quantities and costs grouped by vehicle.</p>
            </div>
        </div>

        <div class="table-wrapper">

            <table>
                <thead>
                    <tr>
                        <th>Vehicle</th>
                        <th>Fuel Purchased</th>
                        <th>Total Cost</th>
                        <th>Records</th>
                    </tr>
                </thead>

                <tbody id="fuelPerformanceBody"></tbody>

            </table>

        </div>

        <p id="fuelPerformanceEmpty"
            class="empty-message"
            hidden>
            No vehicle fuel records available.
        </p>

    </section>

    <!-- FUEL RECORDS -->

    <section class="content-panel">

        <div class="panel-heading">
            <div>
                <h2>Fuel Purchase History</h2>
                <p>View all vehicle fuel purchases.</p>
            </div>
        </div>

        <div class="fuel-controls">

            <input type="search"
                id="fuelSearch"
                placeholder="Search vehicle, driver or station">

            <select id="fuelFilter">
                <option value="All">All vehicles</option>
            </select>

        </div>

        <div class="table-wrapper">

            <table>
                <thead>
                    <tr>
                        <th>Fuel ID</th>
                        <th>Date</th>
                        <th>Vehicle</th>
                        <th>Driver</th>
                        <th>Litres</th>
                        <th>Price/Litre</th>
                        <th>Total Cost</th>
                        <th>Odometer</th>
                        <th>Station</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody id="fuelTableBody"></tbody>

            </table>

        </div>

        <p id="fuelEmpty"
            class="empty-message"
            hidden>
            No fuel records found.
        </p>

    </section>

`;

// INSERT PAGE

document.querySelector(".page-content").appendChild(fuelPage);

// 7. SELECT ELEMENTS

const fuelElements = {

    form: document.getElementById("fuelForm"),

    vehicle: document.getElementById("fuelVehicle"),

    driver: document.getElementById("fuelDriver"),

    litres: document.getElementById("fuelLitres"),

    price: document.getElementById("fuelPrice"),

    total: document.getElementById("fuelTotal"),

    odometer: document.getElementById("fuelOdometer"),

    station: document.getElementById("fuelStation"),

    date: document.getElementById("fuelDate"),

    receipt: document.getElementById("fuelReceipt"),

    search: document.getElementById("fuelSearch"),

    filter: document.getElementById("fuelFilter"),

    table: document.getElementById("fuelTableBody"),

    empty: document.getElementById("fuelEmpty"),

    performanceBody: document.getElementById("fuelPerformanceBody"),

    performanceEmpty: document.getElementById("fuelPerformanceEmpty"),

    totalLitres: document.getElementById("fuelTotalLitres"),

    totalCost: document.getElementById("fuelTotalCost"),

    averagePrice: document.getElementById("fuelAveragePrice"),

    recordCount: document.getElementById("fuelRecordCount")

};

// 8. GENERATE FUEL ID

function generateFuelId() {
    return "FUL" + Date.now();
}

// 9. DISPLAY VEHICLES

function renderFuelVehicles() {

    const vehicles = getFuelVehicles();

    fuelElements.vehicle.innerHTML =
        '<option value="">Select vehicle</option>';

    fuelElements.filter.innerHTML =
        '<option value="All">All vehicles</option>';

    vehicles.forEach(vehicle => {

        const option = document.createElement("option");

        option.value = vehicle.registration;

        option.textContent =
            `${vehicle.registration} - ${vehicle.type}`;

        fuelElements.vehicle.appendChild(option);

        const filterOption = document.createElement("option");

        filterOption.value = vehicle.registration;

        filterOption.textContent = vehicle.registration;

        fuelElements.filter.appendChild(filterOption);

    });

}

// 10. AUTOMATIC DRIVER SELECTION

fuelElements.vehicle.addEventListener("change", function() {

    const vehicles = getFuelVehicles();

    const selected = vehicles.find(
        vehicle => vehicle.registration === this.value
    );

    fuelElements.driver.value =
        selected ? selected.driver : "";

});

// 11. AUTOMATIC COST CALCULATION

function calculateFuelCost() {

    const litres = Number(fuelElements.litres.value);

    const price = Number(fuelElements.price.value);

    if (
        litres > 0 &&
        price > 0 &&
        Number.isFinite(litres) &&
        Number.isFinite(price)
    ) {

        fuelElements.total.value =
            (litres * price).toFixed(2);

    } else {

        fuelElements.total.value = "";

    }

}

fuelElements.litres.addEventListener(
    "input",
    calculateFuelCost
);

fuelElements.price.addEventListener(
    "input",
    calculateFuelCost
);

// 12. CALCULATE FUEL STATISTICS

function calculateFuelStatistics() {

    const totalLitres = girgiirFuelRecords.reduce(
        (sum, item) => sum + Number(item.litres), 0
    );

    const totalCost = girgiirFuelRecords.reduce(
        (sum, item) => sum + Number(item.totalCost), 0
    );

    const averagePrice = totalLitres > 0
        ? totalCost / totalLitres
        : 0;

    fuelElements.totalLitres.textContent =
        totalLitres.toLocaleString("en-KE", {
            maximumFractionDigits: 2
        }) + " L";

    fuelElements.totalCost.textContent =
        formatFuelMoney(totalCost);

    fuelElements.averagePrice.textContent =
        formatFuelMoney(averagePrice) + "/L";

    fuelElements.recordCount.textContent =
        girgiirFuelRecords.length;

}

// 13. VEHICLE PERFORMANCE

function renderFuelPerformance() {

    const vehicles = getFuelVehicles();

    fuelElements.performanceBody.innerHTML = "";

    const performance = vehicles.map(vehicle => {

        const records = girgiirFuelRecords.filter(
            item => item.vehicle === vehicle.registration
        );

        const litres = records.reduce(
            (sum, item) => sum + Number(item.litres), 0
        );

        const cost = records.reduce(
            (sum, item) => sum + Number(item.totalCost), 0
        );

        return {
            registration: vehicle.registration,
            litres,
            cost,
            count: records.length
        };

    });

    const vehiclesWithRecords = performance.filter(
        item => item.count > 0
    );

    vehiclesWithRecords.forEach(item => {

        const row = document.createElement("tr");

        const values = [

            item.registration,

            item.litres.toLocaleString("en-KE") + " L",

            formatFuelMoney(item.cost),

            item.count

        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        fuelElements.performanceBody.appendChild(row);

    });

    fuelElements.performanceEmpty.hidden =
        vehiclesWithRecords.length !== 0;

}

// 14. DISPLAY FUEL RECORDS

function renderGirgiirFuel() {

    const search = fuelElements.search.value
        .trim()
        .toLowerCase();

    const selectedVehicle = fuelElements.filter.value;

    const filtered = girgiirFuelRecords.filter(item => {

        const searchable = [

            item.id,
            item.vehicle,
            item.driver,
            item.station,
            item.receipt,
            item.date

        ].join(" ").toLowerCase();

        const matchesSearch = searchable.includes(search);

        const matchesVehicle =
            selectedVehicle === "All" ||
            item.vehicle === selectedVehicle;

        return matchesSearch && matchesVehicle;

    });

    fuelElements.table.innerHTML = "";

    filtered.forEach(item => {

        const row = document.createElement("tr");

        const values = [

            item.id,

            item.date,

            item.vehicle,

            item.driver,

            Number(item.litres).toLocaleString("en-KE") + " L",

            formatFuelMoney(Number(item.price)),

            formatFuelMoney(Number(item.totalCost)),

            Number(item.odometer).toLocaleString("en-KE") + " KM",

            item.station

        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-button";

        deleteButton.dataset.id = item.id;

        deleteButton.dataset.action = "delete";

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        fuelElements.table.appendChild(row);

    });

    fuelElements.empty.hidden = filtered.length !== 0;

    calculateFuelStatistics();

    renderFuelPerformance();

}

// 15. SAVE FUEL RECORD

fuelElements.form.addEventListener("submit", function(event) {

    event.preventDefault();

    const vehicles = getFuelVehicles();

    const vehicle = vehicles.find(
        item => item.registration === fuelElements.vehicle.value
    );

    if (!vehicle) {

        alert("Please select a valid vehicle.");

        return;

    }

    const litres = Number(fuelElements.litres.value);

    const price = Number(fuelElements.price.value);

    const odometer = Number(fuelElements.odometer.value);

    if (
        !Number.isFinite(litres) ||
        !Number.isFinite(price) ||
        !Number.isFinite(odometer) ||
        litres <= 0 ||
        price <= 0 ||
        odometer < 0
    ) {

        alert("Please enter valid fuel and odometer values.");

        return;

    }

    const previousRecords = girgiirFuelRecords.filter(
        item => item.vehicle === vehicle.registration
    );

    const latestReading = previousRecords.reduce(
        (latest, item) =>
            Math.max(latest, Number(item.odometer) || 0),
        0
    );

    if (odometer < latestReading) {

        alert(
            "Odometer reading cannot be lower than the previous " +
            "record for this vehicle."
        );

        return;

    }

    const record = {

        id: generateFuelId(),

        vehicle: vehicle.registration,

        driver: vehicle.driver || "Not assigned",

        litres,

        price,

        totalCost: litres * price,

        odometer,

        station: fuelElements.station.value.trim(),

        date: fuelElements.date.value,

        receipt: fuelElements.receipt.value.trim()

    };

    girgiirFuelRecords.push(record);

    if (!saveGirgiirFuel()) {

        girgiirFuelRecords.pop();

        return;

    }

    fuelElements.form.reset();

    fuelElements.date.value = getFuelLocalDate();

    fuelElements.total.value = "";

    fuelElements.driver.value = "";

    renderFuelVehicles();

    renderGirgiirFuel();

    alert("Fuel record saved successfully!");

});

// 16. DELETE FUEL RECORD

fuelElements.table.addEventListener("click", function(event) {

    const button = event.target.closest(
        "button[data-action='delete']"
    );

    if (!button) return;

    const id = button.dataset.id;

    const confirmed = confirm(
        "Are you sure you want to delete this fuel record?"
    );

    if (!confirmed) return;

    const previousRecords = [...girgiirFuelRecords];

    girgiirFuelRecords = girgiirFuelRecords.filter(
        item => item.id !== id
    );

    if (!saveGirgiirFuel()) {

        girgiirFuelRecords = previousRecords;

        return;

    }

    renderGirgiirFuel();

    alert("Fuel record deleted successfully!");

});

// 17. SEARCH AND FILTER

fuelElements.search.addEventListener(
    "input",
    renderGirgiirFuel
);

fuelElements.filter.addEventListener(
    "change",
    renderGirgiirFuel
);

// 18. NAVIGATION

document.querySelectorAll(".nav-link[data-page]").forEach(button => {

    button.addEventListener("click", function() {

        const page = this.dataset.page;

        fuelPage.hidden = page !== "fuel";

        if (page === "fuel") {

            document.getElementById("modulePage").hidden = true;

            renderFuelVehicles();

            renderGirgiirFuel();

        }

    });

});

// 19. INITIALISE

renderFuelVehicles();

fuelElements.date.value = getFuelLocalDate();

renderGirgiirFuel();

console.log("GIRGIIR Phase 7 Fuel Management loaded.");
