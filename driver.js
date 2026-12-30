
"use strict";

// ==========================================
// GIRGIIR PHASE 5 - DRIVER MANAGEMENT
// ==========================================

// 1. LOAD DRIVER RECORDS

function loadGirgiirDrivers() {
    try {
        const saved = localStorage.getItem("girgiirDrivers");

        if (saved === null) return [];

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed : [];

    } catch (error) {
        console.error("Driver loading error:", error);
        return [];
    }
}

let girgiirDrivers = loadGirgiirDrivers();

// 2. SAVE DRIVER RECORDS

function saveGirgiirDrivers() {
    try {
        localStorage.setItem(
            "girgiirDrivers",
            JSON.stringify(girgiirDrivers)
        );

        return true;

    } catch (error) {
        console.error("Driver saving error:", error);
        alert("Unable to save driver records.");
        return false;
    }
}

// 3. CREATE DRIVER PAGE

const driversPage = document.createElement("section");

driversPage.id = "driversPage";
driversPage.className = "drivers-page";
driversPage.hidden = true;

driversPage.innerHTML = `

    <div class="drivers-header">
        <div>
            <h1>Driver Management</h1>
            <p>Register and manage company drivers.</p>
        </div>

        <button class="primary-button" id="addDriverButton">
            + Register Driver
        </button>
    </div>

    <!-- DRIVER STATISTICS -->

    <div class="driver-statistics">

        <article class="driver-stat-card">
            <span>Total Drivers</span>
            <h2 id="driverTotal">0</h2>
        </article>

        <article class="driver-stat-card">
            <span>Active Drivers</span>
            <h2 id="driverActive">0</h2>
        </article>

        <article class="driver-stat-card">
            <span>Inactive Drivers</span>
            <h2 id="driverInactive">0</h2>
        </article>

        <article class="driver-stat-card">
            <span>Assigned Vehicles</span>
            <h2 id="driverAssigned">0</h2>
        </article>

    </div>

    <!-- DRIVER REGISTRATION FORM -->

    <section class="content-panel driver-form-panel"
        id="driverFormPanel" hidden>

        <div class="panel-heading">
            <div>
                <h2 id="driverFormTitle">Register New Driver</h2>
                <p>Enter the driver's information below.</p>
            </div>
        </div>

        <form id="driverForm">

            <input type="hidden" id="driverRecordId">

            <div class="driver-form-grid">

                <div>
                    <label for="driverFullName">Full Name</label>
                    <input type="text"
                        id="driverFullName"
                        required
                        placeholder="Enter full name">
                </div>

                <div>
                    <label for="driverPhone">Phone Number</label>
                    <input type="tel"
                        id="driverPhone"
                        required
                        placeholder="e.g. 07XXXXXXXX">
                </div>

                <div>
                    <label for="driverLicence">Driving Licence Number</label>
                    <input type="text"
                        id="driverLicence"
                        required
                        placeholder="Enter licence number">
                </div>

                <div>
                    <label for="driverClass">Licence Class</label>
                    <select id="driverClass" required>
                        <option value="">Select licence class</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="C1">C1</option>
                        <option value="CE">CE</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label for="driverExpiry">Licence Expiry Date</label>
                    <input type="date"
                        id="driverExpiry"
                        required>
                </div>

                <div>
                    <label for="driverEmploymentStatus">
                        Employment Status
                    </label>

                    <select id="driverEmploymentStatus" required>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>

            </div>

            <div class="driver-form-buttons">

                <button type="submit" class="primary-button">
                    Save Driver
                </button>

                <button type="button"
                    class="secondary-button"
                    id="cancelDriverForm">
                    Cancel
                </button>

            </div>

        </form>

    </section>

    <!-- DRIVER REGISTER -->

    <section class="content-panel">

        <div class="panel-heading">
            <div>
                <h2>Registered Drivers</h2>
                <p>View and manage driver information.</p>
            </div>
        </div>

        <div class="driver-controls">

            <input type="search"
                id="driverSearch"
                placeholder="Search driver name or licence...">

            <select id="driverStatusFilter">
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
            </select>

        </div>

        <div class="table-wrapper">

            <table>
                <thead>
                    <tr>
                        <th>Driver ID</th>
                        <th>Full Name</th>
                        <th>Phone</th>
                        <th>Licence Number</th>
                        <th>Licence Class</th>
                        <th>Expiry Date</th>
                        <th>Assigned Vehicle</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody id="driverTableBody"></tbody>

            </table>

        </div>

        <p id="driverEmptyMessage"
            class="empty-message"
            hidden>
            No drivers found.
        </p>

    </section>

`;

document.querySelector(".page-content").appendChild(driversPage);

// 4. SELECT HTML ELEMENTS

const driverElements = {

    page: driversPage,

    form: document.getElementById("driverForm"),

    formPanel: document.getElementById("driverFormPanel"),

    formTitle: document.getElementById("driverFormTitle"),

    recordId: document.getElementById("driverRecordId"),

    name: document.getElementById("driverFullName"),

    phone: document.getElementById("driverPhone"),

    licence: document.getElementById("driverLicence"),

    licenceClass: document.getElementById("driverClass"),

    expiry: document.getElementById("driverExpiry"),

    status: document.getElementById("driverEmploymentStatus"),

    addButton: document.getElementById("addDriverButton"),

    cancelButton: document.getElementById("cancelDriverForm"),

    search: document.getElementById("driverSearch"),

    filter: document.getElementById("driverStatusFilter"),

    table: document.getElementById("driverTableBody"),

    empty: document.getElementById("driverEmptyMessage"),

    total: document.getElementById("driverTotal"),

    active: document.getElementById("driverActive"),

    inactive: document.getElementById("driverInactive"),

    assigned: document.getElementById("driverAssigned")

};

// 5. LOAD VEHICLES FOR DRIVER ASSOCIATION

function getGirgiirVehicles() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("girgiirVehicles")
        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {

        console.error("Unable to read vehicles:", error);

        return [];

    }

}

// 6. DRIVER STATISTICS

function renderDriverStatistics() {

    const vehicles = getGirgiirVehicles();

    const activeDrivers = girgiirDrivers.filter(
        driver => driver.status === "Active"
    );

    const inactiveDrivers = girgiirDrivers.filter(
        driver => driver.status === "Inactive"
    );

    const assignedVehicles = new Set(
        vehicles
            .map(vehicle => vehicle.driver)
            .filter(Boolean)
    );

    driverElements.total.textContent =
        girgiirDrivers.length;

    driverElements.active.textContent =
        activeDrivers.length;

    driverElements.inactive.textContent =
        inactiveDrivers.length;

    driverElements.assigned.textContent =
        assignedVehicles.size;

}

// 7. OPEN DRIVER FORM

function openDriverForm(driver = null) {

    driverElements.form.reset();

    driverElements.formPanel.hidden = false;

    if (driver) {

        driverElements.formTitle.textContent =
            "Edit Driver";

        driverElements.recordId.value = driver.id;

        driverElements.name.value = driver.name;

        driverElements.phone.value = driver.phone;

        driverElements.licence.value = driver.licence;

        driverElements.licenceClass.value =
            driver.licenceClass;

        driverElements.expiry.value = driver.expiry;

        driverElements.status.value = driver.status;

    } else {

        driverElements.formTitle.textContent =
            "Register New Driver";

        driverElements.recordId.value = "";

        driverElements.status.value = "Active";

    }

    driverElements.name.focus();

    driverElements.formPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// 8. CLOSE DRIVER FORM

function closeDriverForm() {

    driverElements.formPanel.hidden = true;

    driverElements.form.reset();

}

// 9. CHECK LICENCE EXPIRY

function getLicenceStatus(expiryDate) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(expiryDate + "T00:00:00");

    if (expiry < today) {
        return "Expired";
    }

    const daysRemaining = Math.ceil(
        (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (daysRemaining <= 30) {
        return "Expiring Soon";
    }

    return "Valid";

}

// 10. DISPLAY DRIVER RECORDS

function renderDrivers() {

    const search = driverElements.search.value
        .trim()
        .toLowerCase();

    const selectedStatus = driverElements.filter.value;

    const vehicles = getGirgiirVehicles();

    const filteredDrivers = girgiirDrivers.filter(driver => {

        const matchesSearch = [

            driver.id,
            driver.name,
            driver.phone,
            driver.licence

        ].join(" ").toLowerCase().includes(search);

        const matchesStatus =
            selectedStatus === "All" ||
            driver.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });

    driverElements.table.innerHTML = "";

    filteredDrivers.forEach(driver => {

        const assignedVehicle = vehicles.find(
            vehicle => vehicle.driver &&
                vehicle.driver.trim().toLowerCase() ===
                driver.name.trim().toLowerCase()
        );

        const row = document.createElement("tr");

        const values = [

            driver.id,

            driver.name,

            driver.phone,

            driver.licence,

            driver.licenceClass,

            driver.expiry,

            assignedVehicle
                ? assignedVehicle.registration
                : "Not assigned"

        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 5) {

                const licenceStatus =
                    getLicenceStatus(driver.expiry);

                cell.title = licenceStatus;

                if (licenceStatus === "Expired") {
                    cell.classList.add("licence-expired");
                }

                if (licenceStatus === "Expiring Soon") {
                    cell.classList.add("licence-warning");
                }

            }

            row.appendChild(cell);

        });

        // EMPLOYMENT STATUS

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");

        badge.className =
            "status " + driver.status.toLowerCase();

        badge.textContent = driver.status;

        statusCell.appendChild(badge);

        row.appendChild(statusCell);

        // ACTION BUTTONS

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-button";

        editButton.dataset.action = "edit";

        editButton.dataset.id = driver.id;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-button";

        deleteButton.dataset.action = "delete";

        deleteButton.dataset.id = driver.id;

        actionCell.append(editButton, deleteButton);

        row.appendChild(actionCell);

        driverElements.table.appendChild(row);

    });

    driverElements.empty.hidden =
        filteredDrivers.length !== 0;

    renderDriverStatistics();

}

// 11. REGISTER OR UPDATE DRIVER

driverElements.form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = driverElements.recordId.value;

    const name = driverElements.name.value.trim();

    const phone = driverElements.phone.value.trim();

    const licence = driverElements.licence.value
        .trim()
        .toUpperCase();

    const licenceClass = driverElements.licenceClass.value;

    const expiry = driverElements.expiry.value;

    const status = driverElements.status.value;

    // CHECK DUPLICATE LICENCE

    const duplicate = girgiirDrivers.some(driver => {

        return driver.licence.toLowerCase() ===
            licence.toLowerCase() &&
            String(driver.id) !== id;

    });

    if (duplicate) {

        alert("This driving licence is already registered.");

        return;

    }

    const driverData = {

        id: id || "DRV" + Date.now(),

        name,

        phone,

        licence,

        licenceClass,

        expiry,

        status

    };

    if (id) {

        const index = girgiirDrivers.findIndex(
            driver => String(driver.id) === id
        );

        if (index === -1) {

            alert("Driver record not found.");

            return;

        }

        const previous = girgiirDrivers[index];

        girgiirDrivers[index] = driverData;

        if (!saveGirgiirDrivers()) {

            girgiirDrivers[index] = previous;

            return;

        }

        alert("Driver updated successfully!");

    } else {

        girgiirDrivers.push(driverData);

        if (!saveGirgiirDrivers()) {

            girgiirDrivers.pop();

            return;

        }

        alert("Driver registered successfully!");

    }

    renderDrivers();

    closeDriverForm();

});

// 12. EDIT AND DELETE DRIVERS

driverElements.table.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    const driver = girgiirDrivers.find(
        item => String(item.id) === id
    );

    if (!driver) return;

    if (button.dataset.action === "edit") {

        openDriverForm(driver);

    }

    if (button.dataset.action === "delete") {

        const vehicles = getGirgiirVehicles();

        const assigned = vehicles.some(vehicle =>
            vehicle.driver &&
            vehicle.driver.trim().toLowerCase() ===
            driver.name.trim().toLowerCase()
        );

        if (assigned) {

            alert(
                "This driver is assigned to a vehicle. " +
                "Update the vehicle assignment before deleting this driver."
            );

            return;

        }

        const confirmed = confirm(
            "Delete driver " + driver.name + "?"
        );

        if (!confirmed) return;

        const previousDrivers = [...girgiirDrivers];

        girgiirDrivers = girgiirDrivers.filter(
            item => String(item.id) !== id
        );

        if (!saveGirgiirDrivers()) {

            girgiirDrivers = previousDrivers;

            return;

        }

        renderDrivers();

        alert("Driver deleted successfully!");

    }

});

// 13. BUTTON EVENTS

driverElements.addButton.addEventListener("click", function() {

    openDriverForm();

});

driverElements.cancelButton.addEventListener("click", function() {

    closeDriverForm();

});

// 14. SEARCH AND FILTER

driverElements.search.addEventListener(
    "input",
    renderDrivers
);

driverElements.filter.addEventListener(
    "change",
    renderDrivers
);

// 15. NAVIGATION

document.querySelectorAll(".nav-link[data-page]").forEach(button => {

    button.addEventListener("click", function() {

        const page = this.dataset.page;

        driversPage.hidden = page !== "drivers";

        if (page === "drivers") {

            document.getElementById("modulePage").hidden = true;

            renderDrivers();

        }

    });

});

// 16. INITIALISE DRIVER MODULE

renderDrivers();

console.log("GIRGIIR Phase 5 Driver Management loaded.");
