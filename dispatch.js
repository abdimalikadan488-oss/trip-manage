
"use strict";

// ==========================================
// GIRGIIR - PHASE 4: DISPATCH MANAGEMENT
// ==========================================

// 1. LOAD DATA

function loadDispatchVehicles() {
    try {
        const data = JSON.parse(
            localStorage.getItem("girgiirVehicles")
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Vehicle loading error:", error);
        return [];
    }
}

function loadDispatchRecords() {
    try {
        const data = JSON.parse(
            localStorage.getItem("girgiirDispatches")
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Dispatch loading error:", error);
        return [];
    }
}

let dispatchVehicles = loadDispatchVehicles();
let dispatchRecords = loadDispatchRecords();

// 2. SAVE DATA

function saveDispatchRecords() {
    try {
        localStorage.setItem(
            "girgiirDispatches",
            JSON.stringify(dispatchRecords)
        );

        return true;
    } catch (error) {
        console.error(error);
        alert("Unable to save dispatch records.");
        return false;
    }
}

function saveDispatchVehicles() {
    try {
        localStorage.setItem(
            "girgiirVehicles",
            JSON.stringify(dispatchVehicles)
        );

        return true;
    } catch (error) {
        console.error(error);
        alert("Unable to update vehicle records.");
        return false;
    }
}

// 3. CREATE DISPATCH PAGE

const dispatchPage = document.createElement("section");

dispatchPage.id = "dispatchPage";
dispatchPage.className = "dispatch-page";
dispatchPage.hidden = true;

dispatchPage.innerHTML = `
    <div class="dispatch-header">
        <div>
            <h1>Dispatch Management</h1>
            <p>Assign vehicles to customer transport orders.</p>
        </div>
    </div>

    <div class="dispatch-statistics">

        <div class="dispatch-stat-card">
            <span>Total Dispatches</span>
            <h2 id="dispatchTotal">0</h2>
        </div>

        <div class="dispatch-stat-card">
            <span>Pending</span>
            <h2 id="dispatchPending">0</h2>
        </div>

        <div class="dispatch-stat-card">
            <span>Dispatched</span>
            <h2 id="dispatchActive">0</h2>
        </div>

        <div class="dispatch-stat-card">
            <span>Completed</span>
            <h2 id="dispatchCompleted">0</h2>
        </div>

    </div>

    <section class="content-panel dispatch-form-panel">

        <div class="panel-heading">
            <div>
                <h2>Create New Dispatch</h2>
                <p>Enter the transport order information.</p>
            </div>
        </div>

        <form id="dispatchForm">

            <div class="dispatch-form-grid">

                <div>
                    <label for="dispatchCustomer">Customer Name</label>
                    <input id="dispatchCustomer"
                        type="text"
                        required
                        placeholder="Customer name">
                </div>

                <div>
                    <label for="dispatchVehicle">Select Vehicle</label>
                    <select id="dispatchVehicle" required>
                        <option value="">Select available vehicle</option>
                    </select>
                </div>

                <div>
                    <label for="dispatchDriver">Driver</label>
                    <input id="dispatchDriver"
                        type="text"
                        readonly
                        placeholder="Selected vehicle's driver">
                </div>

                <div>
                    <label for="dispatchOrigin">Origin</label>
                    <input id="dispatchOrigin"
                        type="text"
                        required
                        placeholder="e.g. Garissa">
                </div>

                <div>
                    <label for="dispatchDestination">Destination</label>
                    <input id="dispatchDestination"
                        type="text"
                        required
                        placeholder="e.g. Mandera">
                </div>

                <div>
                    <label for="dispatchCargo">Cargo</label>
                    <input id="dispatchCargo"
                        type="text"
                        required
                        placeholder="e.g. Cement">
                </div>

                <div>
                    <label for="dispatchQuantity">Cargo Quantity</label>
                    <input id="dispatchQuantity"
                        type="number"
                        min="0.01"
                        step="any"
                        required
                        placeholder="Enter quantity">
                </div>

                <div>
                    <label for="dispatchUnit">Quantity Unit</label>
                    <select id="dispatchUnit" required>
                        <option value="Tonnes">Tonnes</option>
                        <option value="Litres">Litres</option>
                        <option value="Bags">Bags</option>
                        <option value="Pieces">Pieces</option>
                    </select>
                </div>

                <div>
                    <label for="dispatchDate">Dispatch Date</label>
                    <input id="dispatchDate"
                        type="date"
                        required>
                </div>

            </div>

            <button type="submit" class="primary-button">
                Create Dispatch
            </button>

        </form>

    </section>

    <section class="content-panel">

        <div class="panel-heading">
            <div>
                <h2>Dispatch Records</h2>
                <p>Monitor all transport assignments.</p>
            </div>
        </div>

        <div class="dispatch-controls">

            <input id="dispatchSearch"
                type="search"
                placeholder="Search customer, vehicle or route">

            <select id="dispatchFilter">
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Dispatched">Dispatched</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
            </select>

        </div>

        <div class="table-wrapper">

            <table>
                <thead>
                    <tr>
                        <th>Dispatch ID</th>
                        <th>Customer</th>
                        <th>Route</th>
                        <th>Vehicle</th>
                        <th>Driver</th>
                        <th>Cargo</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody id="dispatchTableBody"></tbody>

            </table>

        </div>

        <p id="dispatchEmpty" class="empty-message" hidden>
            No dispatch records found.
        </p>

    </section>
`;

// Insert alongside the other pages.
document.querySelector(".page-content").appendChild(dispatchPage);

// 4. SELECT ELEMENTS

const dispatchElements = {
    form: document.getElementById("dispatchForm"),
    customer: document.getElementById("dispatchCustomer"),
    vehicle: document.getElementById("dispatchVehicle"),
    driver: document.getElementById("dispatchDriver"),
    origin: document.getElementById("dispatchOrigin"),
    destination: document.getElementById("dispatchDestination"),
    cargo: document.getElementById("dispatchCargo"),
    quantity: document.getElementById("dispatchQuantity"),
    unit: document.getElementById("dispatchUnit"),
    date: document.getElementById("dispatchDate"),
    search: document.getElementById("dispatchSearch"),
    filter: document.getElementById("dispatchFilter"),
    table: document.getElementById("dispatchTableBody"),
    empty: document.getElementById("dispatchEmpty"),
    total: document.getElementById("dispatchTotal"),
    pending: document.getElementById("dispatchPending"),
    active: document.getElementById("dispatchActive"),
    completed: document.getElementById("dispatchCompleted")
};

// 5. GENERATE DISPATCH ID

function generateDispatchId() {
    const nextNumber = dispatchRecords.length + 1;

    return "DSP" + String(nextNumber).padStart(4, "0");
}

// 6. LOAD AVAILABLE VEHICLES

function renderDispatchVehicles() {

    dispatchVehicles = loadDispatchVehicles();

    const available = dispatchVehicles.filter(
        vehicle => vehicle.status === "Available"
    );

    dispatchElements.vehicle.innerHTML =
        '<option value="">Select available vehicle</option>';

    available.forEach(vehicle => {

        const option = document.createElement("option");

        option.value = vehicle.registration;

        option.textContent =
            `${vehicle.registration} - ${vehicle.type}`;

        dispatchElements.vehicle.appendChild(option);

    });

}

// 7. AUTOMATICALLY SELECT DRIVER

dispatchElements.vehicle.addEventListener("change", function() {

    const selectedVehicle = dispatchVehicles.find(
        vehicle => vehicle.registration === this.value
    );

    dispatchElements.driver.value =
        selectedVehicle ? selectedVehicle.driver : "";

});

// 8. UPDATE STATISTICS

function renderDispatchStatistics() {

    dispatchElements.total.textContent =
        dispatchRecords.length;

    dispatchElements.pending.textContent =
        dispatchRecords.filter(
            item => item.status === "Pending"
        ).length;

    dispatchElements.active.textContent =
        dispatchRecords.filter(
            item => item.status === "Dispatched"
        ).length;

    dispatchElements.completed.textContent =
        dispatchRecords.filter(
            item => item.status === "Completed"
        ).length;

}

// 9. DISPLAY DISPATCH RECORDS

function renderDispatches() {

    const search = dispatchElements.search.value
        .trim()
        .toLowerCase();

    const filter = dispatchElements.filter.value;

    const filtered = dispatchRecords.filter(item => {

        const text = [
            item.id,
            item.customer,
            item.origin,
            item.destination,
            item.vehicle,
            item.driver,
            item.cargo
        ].join(" ").toLowerCase();

        const matchesSearch = text.includes(search);

        const matchesStatus =
            filter === "All" || item.status === filter;

        return matchesSearch && matchesStatus;

    });

    dispatchElements.table.innerHTML = "";

    filtered.forEach(item => {

        const row = document.createElement("tr");

        const values = [
            item.id,
            item.customer,
            `${item.origin} - ${item.destination}`,
            item.vehicle,
            item.driver,
            `${item.cargo} (${item.quantity} ${item.unit})`,
            item.date,
            item.status
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 7) {
                cell.innerHTML = "";
                const badge = document.createElement("span");
                badge.className = "status " +
                    item.status.toLowerCase();
                badge.textContent = item.status;
                cell.appendChild(badge);
            }

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        if (item.status === "Pending") {

            const startButton = document.createElement("button");
            startButton.textContent = "Dispatch";
            startButton.className = "edit-button";
            startButton.dataset.action = "dispatch";
            startButton.dataset.id = item.id;

            const cancelButton = document.createElement("button");
            cancelButton.textContent = "Cancel";
            cancelButton.className = "delete-button";
            cancelButton.dataset.action = "cancel";
            cancelButton.dataset.id = item.id;

            actionCell.append(startButton, cancelButton);

        } else if (item.status === "Dispatched") {

            const completeButton = document.createElement("button");
            completeButton.textContent = "Complete";
            completeButton.className = "edit-button";
            completeButton.dataset.action = "complete";
            completeButton.dataset.id = item.id;

            actionCell.appendChild(completeButton);

        } else {
            actionCell.textContent = "—";
        }

        row.appendChild(actionCell);

        dispatchElements.table.appendChild(row);

    });

    dispatchElements.empty.hidden = filtered.length !== 0;

    renderDispatchStatistics();

}

// 10. CREATE NEW DISPATCH

dispatchElements.form.addEventListener("submit", function(event) {

    event.preventDefault();

    dispatchVehicles = loadDispatchVehicles();

    const registration = dispatchElements.vehicle.value;

    const vehicle = dispatchVehicles.find(
        item => item.registration === registration
    );

    if (!vehicle || vehicle.status !== "Available") {
        alert("Please select an available vehicle.");
        renderDispatchVehicles();
        return;
    }

    const record = {

        id: generateDispatchId(),

        customer: dispatchElements.customer.value.trim(),

        vehicle: vehicle.registration,

        driver: vehicle.driver,

        origin: dispatchElements.origin.value.trim(),

        destination: dispatchElements.destination.value.trim(),

        cargo: dispatchElements.cargo.value.trim(),

        quantity: Number(dispatchElements.quantity.value),

        unit: dispatchElements.unit.value,

        date: dispatchElements.date.value,

        status: "Pending"

    };

    if (!record.quantity || record.quantity <= 0) {
        alert("Enter a valid cargo quantity.");
        return;
    }

    dispatchRecords.push(record);

    if (!saveDispatchRecords()) {
        dispatchRecords.pop();
        return;
    }

    dispatchElements.form.reset();

    renderDispatchVehicles();
    renderDispatches();

    alert("Dispatch created successfully!");

});

// 11. DISPATCH ACTIONS

dispatchElements.table.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    const action = button.dataset.action;

    const record = dispatchRecords.find(
        item => item.id === id
    );

    if (!record) return;

    dispatchVehicles = loadDispatchVehicles();

    if (action === "dispatch") {

        const vehicle = dispatchVehicles.find(
            item => item.registration === record.vehicle
        );

        if (!vehicle || vehicle.status !== "Available") {
            alert("This vehicle is no longer available.");
            renderDispatchVehicles();
            return;
        }

        vehicle.status = "On Trip";
        record.status = "Dispatched";

        if (!saveDispatchVehicles()) {
            vehicle.status = "Available";
            record.status = "Pending";
            return;
        }

        if (!saveDispatchRecords()) {
            vehicle.status = "Available";
            record.status = "Pending";
            saveDispatchVehicles();
            return;
        }

        alert("Vehicle dispatched successfully!");

    }

    if (action === "complete") {

        const vehicle = dispatchVehicles.find(
            item => item.registration === record.vehicle
        );

        if (vehicle) {
            vehicle.status = "Available";
        }

        record.status = "Completed";

        if (!saveDispatchVehicles()) {
            record.status = "Dispatched";
            return;
        }

        if (!saveDispatchRecords()) {
            record.status = "Dispatched";

            if (vehicle) {
                vehicle.status = "On Trip";
                saveDispatchVehicles();
            }

            return;
        }

        alert("Dispatch completed successfully!");

    }

    if (action === "cancel") {

        const confirmed = confirm(
            "Are you sure you want to cancel this dispatch?"
        );

        if (!confirmed) return;

        record.status = "Cancelled";

        if (!saveDispatchRecords()) {
            record.status = "Pending";
            return;
        }

        alert("Dispatch cancelled.");

    }

    renderDispatchVehicles();
    renderDispatches();

});

// 12. SEARCH AND FILTER

dispatchElements.search.addEventListener(
    "input",
    renderDispatches
);

dispatchElements.filter.addEventListener(
    "change",
    renderDispatches
);

// 13. NAVIGATION INTEGRATION

document.querySelectorAll(".nav-link[data-page]").forEach(button => {

    button.addEventListener("click", function() {

        const page = this.dataset.page;

        dispatchPage.hidden = page !== "dispatch";

        if (page === "dispatch") {

            document.getElementById("modulePage").hidden = true;

            renderDispatchVehicles();
            renderDispatches();

        }

    });

});

// 14. INITIALISE

dispatchElements.date.value =
    new Date().toISOString().split("T")[0];

renderDispatchVehicles();
renderDispatches();

console.log("GIRGIIR Phase 4 Dispatch Management loaded.");
