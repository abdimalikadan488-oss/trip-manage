
document.addEventListener("DOMContentLoaded", function () {

    // GET ELEMENTS
    const navigationButtons = document.querySelectorAll(".nav-link");
    const pages = document.querySelectorAll(".page");
    const pageTitle = document.getElementById("pageTitle");
    const currentDate = document.getElementById("currentDate");
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    // PAGE TITLES
    const pageNames = {
        dashboard: "Dashboard",
        fleet: "Fleet Management",
        trips: "Trip Management",
        dispatch: "Dispatch Management",
        drivers: "Driver Management",
        fuel: "Fuel Management",
        finance: "Finance Management",
        reports: "Reports and Analytics"
    };

    // SHOW SELECTED PAGE
    function showPage(pageId) {

        const selectedPage = document.getElementById(pageId);

        if (!selectedPage) {
            console.error("Page not found:", pageId);
            return;
        }

        // Hide all pages
        pages.forEach(function (page) {
            page.hidden = true;
            page.classList.remove("active");
        });

        // Show selected page
        selectedPage.hidden = false;
        selectedPage.classList.add("active");

        // Update navigation
        navigationButtons.forEach(function (button) {
            button.classList.remove("active");

            if (button.dataset.page === pageId) {
                button.classList.add("active");
            }
        });

        // Update heading
        pageTitle.textContent = pageNames[pageId] || "GIRGIIR";

        // Close mobile sidebar
        sidebar.classList.remove("open");

        // Return to top when changing pages
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }

    // SIDEBAR NAVIGATION
    navigationButtons.forEach(function (button) {

        button.addEventListener("click", function () {
            showPage(button.dataset.page);
        });

    });

    // DASHBOARD BUTTONS
    document.querySelectorAll("[data-page]").forEach(function (button) {

        button.addEventListener("click", function () {

            const pageId = button.dataset.page;

            if (pageId) {
                showPage(pageId);
            }

        });

    });

    // MOBILE MENU
    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });

    // CURRENT DATE
    function updateDate() {

        const today = new Date();

        currentDate.textContent = today.toLocaleDateString("en-KE", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });

    }

    updateDate();

    // INITIAL PAGE
    showPage("dashboard");

    console.log("GIRGIIR Phase 1 loaded successfully.");

});
"use strict";

// ============================================
// GIRGIIR TRANSPORT MANAGEMENT SYSTEM
// PHASE 3: TRIP MANAGEMENT
// ============================================


// 1. INITIAL VEHICLES

const initialVehicles = [
    {
        id: 1,
        registration: "KDA 123A",
        type: "Trailer",
        driver: "Ahmed Ali",
        capacity: "30 tonnes",
        mileage: 120000,
        status: "On Trip"
    },
    {
        id: 2,
        registration: "KDB 456B",
        type: "Fuel Tanker",
        driver: "Mohamed Hassan",
        capacity: "30,000 litres",
        mileage: 95000,
        status: "Available"
    },
    {
        id: 3,
        registration: "KDC 789C",
        type: "Flatbed",
        driver: "Abdi Omar",
        capacity: "25 tonnes",
        mileage: 150000,
        status: "Maintenance"
    },
    {
        id: 4,
        registration: "KDD 234D",
        type: "Tipper",
        driver: "Yusuf Ahmed",
        capacity: "20 tonnes",
        mileage: 80000,
        status: "Available"
    },
    {
        id: 5,
        registration: "KDE 567E",
        type: "Cargo Truck",
        driver: "Ali Ibrahim",
        capacity: "15 tonnes",
        mileage: 110000,
        status: "On Trip"
    }
];


// 2. INITIAL TRIPS

const initialTrips = [
    {
        id: "TR001",
        customer: "Existing Customer",
        origin: "Garissa",
        destination: "Mandera",
        vehicle: "KDA 123A",
        cargo: "General Cargo",
        quantity: "30 tonnes",
        charge: 0,
        startDate: "",
        status: "Ongoing"
    },
    {
        id: "TR002",
        customer: "Existing Customer",
        origin: "Nairobi",
        destination: "Mombasa",
        vehicle: "KDB 456B",
        cargo: "General Cargo",
        quantity: "20 tonnes",
        charge: 0,
        startDate: "",
        status: "Completed"
    },
    {
        id: "TR003",
        customer: "Existing Customer",
        origin: "Eldoret",
        destination: "Congo",
        vehicle: "KDE 567E",
        cargo: "General Cargo",
        quantity: "15 tonnes",
        charge: 0,
        startDate: "",
        status: "Ongoing"
    }
];


// 3. FINANCIAL DEMO RECORDS

const financialRecords = [
    { type: "Revenue", amount: 850000 },
    { type: "Revenue", amount: 650000 },
    { type: "Expense", amount: 300000 },
    { type: "Expense", amount: 200000 }
];


// 4. LOAD DATA

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);

        if (saved === null) {
            return fallback.map(item => ({ ...item }));
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            throw new Error("Invalid stored data");
        }

        return parsed;

    } catch (error) {
        console.error("Loading error:", error);
        alert("Some saved data could not be loaded.");
        return fallback.map(item => ({ ...item }));
    }
}

let vehicles = loadData("girgiirVehicles", initialVehicles);
let trips = loadData("girgiirTrips", initialTrips);


// 5. SAVE DATA

function saveVehicles() {
    try {
        localStorage.setItem(
            "girgiirVehicles",
            JSON.stringify(vehicles)
        );
        return true;

    } catch (error) {
        console.error(error);
        alert("Could not save vehicle information.");
        return false;
    }
}

function saveTrips() {
    try {
        localStorage.setItem(
            "girgiirTrips",
            JSON.stringify(trips)
        );
        return true;

    } catch (error) {
        console.error(error);
        alert("Could not save trip information.");
        return false;
    }
}


// 6. SELECT HTML ELEMENTS

const elements = {
    sidebar: document.getElementById("sidebar"),
    menuToggle: document.getElementById("menuToggle"),
    pageTitle: document.getElementById("pageTitle"),

    dashboardPage: document.getElementById("dashboardPage"),
    fleetPage: document.getElementById("fleetPage"),
    tripsPage: document.getElementById("tripsPage"),
    modulePage: document.getElementById("modulePage"),

    moduleHeading: document.getElementById("moduleHeading"),
    moduleDescription: document.getElementById("moduleDescription"),

    totalVehicles: document.getElementById("totalVehicles"),
    activeTrips: document.getElementById("activeTrips"),
    availableVehicles: document.getElementById("availableVehicles"),
    monthlyRevenue: document.getElementById("monthlyRevenue"),
    dashboardFleetBody: document.getElementById("dashboardFleetBody"),

    fleetTotal: document.getElementById("fleetTotal"),
    fleetAvailable: document.getElementById("fleetAvailable"),
    fleetOnTrip: document.getElementById("fleetOnTrip"),
    fleetMaintenance: document.getElementById("fleetMaintenance"),

    fleetTableBody: document.getElementById("fleetTableBody"),
    fleetEmpty: document.getElementById("fleetEmpty"),
    vehicleSearch: document.getElementById("vehicleSearch"),
    statusFilter: document.getElementById("statusFilter"),

    vehicleModal: document.getElementById("vehicleModal"),
    vehicleForm: document.getElementById("vehicleForm"),
    modalTitle: document.getElementById("modalTitle"),
    vehicleId: document.getElementById("vehicleId"),
    registration: document.getElementById("registration"),
    vehicleType: document.getElementById("vehicleType"),
    driver: document.getElementById("driver"),
    capacity: document.getElementById("capacity"),
    mileage: document.getElementById("mileage"),
    vehicleStatus: document.getElementById("vehicleStatus"),
    addVehicleBtn: document.getElementById("addVehicleBtn"),
    closeModal: document.getElementById("closeModal"),
    cancelModal: document.getElementById("cancelModal"),

    tripsTableBody: document.getElementById("tripTableBody"),
    tripTotal: document.getElementById("tripTotal"),
    tripPlanned: document.getElementById("tripPlanned"),
    tripOngoing: document.getElementById("tripOngoing"),
    tripCompleted: document.getElementById("tripCompleted"),
    tripSearch: document.getElementById("tripSearch"),
    tripStatusFilter: document.getElementById("tripStatusFilter"),
    tripEmpty: document.getElementById("tripEmpty"),

    tripModal: document.getElementById("tripModal"),
    tripForm: document.getElementById("tripForm"),
    tripModalTitle: document.getElementById("tripModalTitle"),
    tripId: document.getElementById("tripId"),
    tripCustomer: document.getElementById("tripCustomer"),
    tripOrigin: document.getElementById("tripOrigin"),
    tripDestination: document.getElementById("tripDestination"),
    tripVehicle: document.getElementById("tripVehicle"),
    tripCargo: document.getElementById("tripCargo"),
    tripQuantity: document.getElementById("tripQuantity"),
    tripCharge: document.getElementById("tripCharge"),
    tripStartDate: document.getElementById("tripStartDate"),
    tripStatus: document.getElementById("tripStatus"),
    addTripBtn: document.getElementById("addTripBtn"),
    closeTripModal: document.getElementById("closeTripModal"),
    cancelTripModal: document.getElementById("cancelTripModal"),

    currentDate: document.getElementById("currentDate")
};


// 7. APPLICATION STATE

const state = {
    currentPage: "dashboard"
};


// 8. HELPER FUNCTIONS

function formatMoney(amount) {
    return new Intl.NumberFormat("en-KE", {
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

function createStatusBadge(status) {
    const classes = {
        "Available": "available",
        "On Trip": "ongoing",
        "Maintenance": "maintenance",
        "Planned": "planned",
        "Ongoing": "ongoing",
        "Completed": "completed",
        "Cancelled": "cancelled"
    };

    const className = classes[status] || "planned";

    return `<span class="status ${className}">
        ${escapeHTML(status)}
    </span>`;
}


// 9. DASHBOARD CALCULATIONS

function countActiveTrips() {
    return trips.filter(
        trip => trip.status === "Ongoing"
    ).length;
}

function calculateRevenue() {
    return financialRecords
        .filter(record => record.type === "Revenue")
        .reduce((total, record) => total + record.amount, 0);
}


// 10. RENDER DASHBOARD

function renderDashboard() {

    elements.totalVehicles.textContent = vehicles.length;

    elements.activeTrips.textContent = countActiveTrips();

    elements.availableVehicles.textContent =
        vehicles.filter(vehicle =>
            vehicle.status === "Available"
        ).length;

    elements.monthlyRevenue.textContent =
        "KES " + formatMoney(calculateRevenue());

    elements.dashboardFleetBody.innerHTML =
        vehicles.slice(0, 8).map(vehicle => `
            <tr>
                <td>${escapeHTML(vehicle.registration)}</td>
                <td>${escapeHTML(vehicle.type)}</td>
                <td>${escapeHTML(vehicle.driver)}</td>
                <td>${createStatusBadge(vehicle.status)}</td>
            </tr>
        `).join("");
}


// 11. RENDER FLEET

function renderVehicles() {

    const search = elements.vehicleSearch.value.toLowerCase();
    const filter = elements.statusFilter.value;

    const filteredVehicles = vehicles.filter(vehicle => {

        const matchesSearch =
            vehicle.registration.toLowerCase().includes(search) ||
            vehicle.driver.toLowerCase().includes(search) ||
            vehicle.type.toLowerCase().includes(search);

        const matchesStatus =
            filter === "All" || vehicle.status === filter;

        return matchesSearch && matchesStatus;
    });

    elements.fleetTotal.textContent = vehicles.length;

    elements.fleetAvailable.textContent =
        vehicles.filter(v => v.status === "Available").length;

    elements.fleetOnTrip.textContent =
        vehicles.filter(v => v.status === "On Trip").length;

    elements.fleetMaintenance.textContent =
        vehicles.filter(v => v.status === "Maintenance").length;

    elements.fleetTableBody.innerHTML =
        filteredVehicles.map(vehicle => `
            <tr>
                <td>${escapeHTML(vehicle.registration)}</td>
                <td>${escapeHTML(vehicle.type)}</td>
                <td>${escapeHTML(vehicle.driver)}</td>
                <td>${escapeHTML(vehicle.capacity)}</td>
                <td>${formatMoney(vehicle.mileage)} km</td>
                <td>${createStatusBadge(vehicle.status)}</td>

                <td>
                    <div class="action-buttons">
                        <button class="edit-button"
                            data-action="edit"
                            data-id="${vehicle.id}">
                            Edit
                        </button>

                        <button class="delete-button"
                            data-action="delete"
                            data-id="${vehicle.id}">
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join("");

    elements.fleetEmpty.hidden = filteredVehicles.length !== 0;
}


// 12. VEHICLE FORM

function openVehicleForm(vehicle = null) {

    elements.vehicleForm.reset();

    if (vehicle) {
        elements.modalTitle.textContent = "Edit Vehicle";

        elements.vehicleId.value = vehicle.id;
        elements.registration.value = vehicle.registration;
        elements.vehicleType.value = vehicle.type;
        elements.driver.value = vehicle.driver;
        elements.capacity.value = vehicle.capacity;
        elements.mileage.value = vehicle.mileage;
        elements.vehicleStatus.value = vehicle.status;

    } else {
        elements.modalTitle.textContent = "Register New Vehicle";
        elements.vehicleId.value = "";
    }

    elements.vehicleModal.hidden = false;
}

function closeVehicleForm() {
    elements.vehicleModal.hidden = true;
}


// 13. SAVE VEHICLE

elements.vehicleForm.addEventListener("submit", event => {

    event.preventDefault();

    const id = Number(elements.vehicleId.value);

    const registration = elements.registration.value
        .trim().toUpperCase();

    const duplicate = vehicles.find(vehicle =>
        vehicle.registration.toUpperCase() === registration &&
        vehicle.id !== id
    );

    if (duplicate) {
        alert("This vehicle registration already exists.");
        return;
    }

    const existingVehicle = vehicles.find(vehicle => vehicle.id === id);

    if (existingVehicle && existingVehicle.status === "On Trip") {
        const hasActiveTrip = trips.some(trip =>
            trip.vehicle === existingVehicle.registration &&
            trip.status === "Ongoing"
        );

        if (hasActiveTrip && elements.vehicleStatus.value !== "On Trip") {
            alert("Complete or cancel the active trip before changing this vehicle status.");
            return;
        }
    }

    const vehicle = {
        id: id || Date.now(),
        registration,
        type: elements.vehicleType.value,
        driver: elements.driver.value.trim(),
        capacity: elements.capacity.value.trim(),
        mileage: Number(elements.mileage.value),
        status: elements.vehicleStatus.value
    };

    const previousVehicles = [...vehicles];

    if (id) {
        vehicles = vehicles.map(item =>
            item.id === id ? vehicle : item
        );
    } else {
        vehicles.push(vehicle);
    }

    if (!saveVehicles()) {
        vehicles = previousVehicles;
        return;
    }

    closeVehicleForm();
    refreshApplication();

    alert("Vehicle saved successfully!");
});


// 14. VEHICLE TABLE ACTIONS

elements.fleetTableBody.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const vehicle = vehicles.find(item => item.id === id);

    if (!vehicle) return;

    if (button.dataset.action === "edit") {
        openVehicleForm(vehicle);
    }

    if (button.dataset.action === "delete") {

        const hasTrip = trips.some(trip =>
            trip.vehicle === vehicle.registration &&
            (trip.status === "Ongoing" || trip.status === "Planned")
        );

        if (hasTrip) {
            alert("This vehicle has an active or planned trip. Complete or cancel that trip first.");
            return;
        }

        if (!confirm(`Delete ${vehicle.registration}?`)) return;

        const previousVehicles = [...vehicles];

        vehicles = vehicles.filter(item => item.id !== id);

        if (!saveVehicles()) {
            vehicles = previousVehicles;
            return;
        }

        refreshApplication();
    }
});


// 15. TRIP ID GENERATOR

function generateTripId() {

    const numbers = trips.map(trip => {
        const match = trip.id.match(/^TR(\d+)$/);
        return match ? Number(match[1]) : 0;
    });

    const nextNumber = Math.max(0, ...numbers) + 1;

    return "TR" + String(nextNumber).padStart(3, "0");
}


// 16. VEHICLE OPTIONS FOR TRIPS

function populateVehicleOptions(currentTrip = null) {

    const currentRegistration = currentTrip
        ? currentTrip.vehicle
        : "";

    const availableVehicles = vehicles.filter(vehicle => {

        if (vehicle.registration === currentRegistration) {
            return true;
        }

        return vehicle.status === "Available";
    });

    elements.tripVehicle.innerHTML =
        `<option value="">Select available vehicle</option>` +
        availableVehicles.map(vehicle => `
            <option value="${escapeHTML(vehicle.registration)}">
                ${escapeHTML(vehicle.registration)} -
                ${escapeHTML(vehicle.type)} -
                ${escapeHTML(vehicle.driver)}
            </option>
        `).join("");
}


// 17. OPEN TRIP FORM

function openTripForm(trip = null) {

    elements.tripForm.reset();

    populateVehicleOptions(trip);

    if (trip) {

        elements.tripModalTitle.textContent = "Edit Trip";

        elements.tripId.value = trip.id;
        elements.tripCustomer.value = trip.customer;
        elements.tripOrigin.value = trip.origin;
        elements.tripDestination.value = trip.destination;
        elements.tripVehicle.value = trip.vehicle;
        elements.tripCargo.value = trip.cargo;
        elements.tripQuantity.value = trip.quantity;
        elements.tripCharge.value = trip.charge;
        elements.tripStartDate.value = trip.startDate;
        elements.tripStatus.value = trip.status;

    } else {

        elements.tripModalTitle.textContent = "Create New Trip";

        elements.tripId.value = "";
        elements.tripStartDate.value =
            new Date().toISOString().slice(0, 10);
        elements.tripStatus.value = "Planned";
    }

    elements.tripModal.hidden = false;
}

function closeTripForm() {
    elements.tripModal.hidden = true;
}


// 18. KEEP VEHICLE STATUS CONNECTED TO TRIPS

function syncVehicleStatuses() {

    vehicles = vehicles.map(vehicle => {

        const activeTrip = trips.some(trip =>
            trip.vehicle === vehicle.registration &&
            trip.status === "Ongoing"
        );

        if (activeTrip) {
            return { ...vehicle, status: "On Trip" };
        }

        if (vehicle.status === "On Trip") {
            return { ...vehicle, status: "Available" };
        }

        return vehicle;
    });
}


// 19. SAVE TRIP

elements.tripForm.addEventListener("submit", event => {

    event.preventDefault();

    const id = elements.tripId.value;

    const previousTrips = [...trips];
    const previousVehicles = [...vehicles];

    const selectedRegistration = elements.tripVehicle.value;

    const existingTrip = trips.find(trip => trip.id === id);

    const selectedVehicle = vehicles.find(vehicle =>
        vehicle.registration === selectedRegistration
    );

    if (!selectedVehicle) {
        alert("Please select a valid vehicle.");
        return;
    }

    const alreadyAssigned = trips.some(trip =>
        trip.vehicle === selectedRegistration &&
        trip.status === "Ongoing" &&
        trip.id !== id
    );

    if (alreadyAssigned) {
        alert("This vehicle is already assigned to an ongoing trip.");
        return;
    }

    if (selectedVehicle.status === "Maintenance") {
        alert("This vehicle is under maintenance.");
        return;
    }

    if (selectedVehicle.status === "On Trip" &&
        (!existingTrip || existingTrip.vehicle !== selectedRegistration)) {
        alert("This vehicle is already on another trip.");
        return;
    }

    const trip = {
        id: id || generateTripId(),
        customer: elements.tripCustomer.value.trim(),
        origin: elements.tripOrigin.value.trim(),
        destination: elements.tripDestination.value.trim(),
        vehicle: selectedRegistration,
        cargo: elements.tripCargo.value.trim(),
        quantity: elements.tripQuantity.value.trim(),
        charge: Number(elements.tripCharge.value),
        startDate: elements.tripStartDate.value,
        status: elements.tripStatus.value
    };

    if (id) {
        trips = trips.map(item =>
            item.id === id ? trip : item
        );
    } else {
        trips.push(trip);
    }

    syncVehicleStatuses();

    if (!saveTrips() || !saveVehicles()) {

        trips = previousTrips;
        vehicles = previousVehicles;

        saveTrips();
        saveVehicles();

        return;
    }

    closeTripForm();
    refreshApplication();

    alert("Trip saved successfully!");
});


// 20. RENDER TRIPS

function renderTrips() {

    const search = elements.tripSearch.value.toLowerCase();
    const filter = elements.tripStatusFilter.value;

    const filteredTrips = trips.filter(trip => {

        const matchesSearch =
            trip.id.toLowerCase().includes(search) ||
            trip.customer.toLowerCase().includes(search) ||
            trip.origin.toLowerCase().includes(search) ||
            trip.destination.toLowerCase().includes(search) ||
            trip.vehicle.toLowerCase().includes(search);

        const matchesStatus =
            filter === "All" || trip.status === filter;

        return matchesSearch && matchesStatus;
    });

    elements.tripTotal.textContent = trips.length;

    elements.tripPlanned.textContent =
        trips.filter(trip => trip.status === "Planned").length;

    elements.tripOngoing.textContent =
        trips.filter(trip => trip.status === "Ongoing").length;

    elements.tripCompleted.textContent =
        trips.filter(trip => trip.status === "Completed").length;

    elements.tripsTableBody.innerHTML =
        filteredTrips.map(trip => `
            <tr>
                <td><strong>${escapeHTML(trip.id)}</strong></td>
                <td>${escapeHTML(trip.customer)}</td>
                <td>${escapeHTML(trip.origin)} - ${escapeHTML(trip.destination)}</td>
                <td>${escapeHTML(trip.vehicle)}</td>
                <td>${escapeHTML(trip.cargo)}</td>
                <td>${escapeHTML(trip.quantity)}</td>
                <td>${formatMoney(trip.charge)}</td>
                <td>${createStatusBadge(trip.status)}</td>

                <td>
                    <div class="action-buttons">

                        <button class="edit-button"
                            data-trip-action="edit"
                            data-id="${escapeHTML(trip.id)}">
                            Edit
                        </button>

                        <button class="delete-button"
                            data-trip-action="delete"
                            data-id="${escapeHTML(trip.id)}">
                            Delete
                        </button>

                    </div>
                </td>
            </tr>
        `).join("");

    elements.tripEmpty.hidden = filteredTrips.length !== 0;
}


// 21. TRIP TABLE ACTIONS

elements.tripsTableBody.addEventListener("click", event => {

    const button = event.target.closest("button[data-trip-action]");

    if (!button) return;

    const id = button.dataset.id;

    const trip = trips.find(item => item.id === id);

    if (!trip) return;

    if (button.dataset.tripAction === "edit") {
        openTripForm(trip);
    }

    if (button.dataset.tripAction === "delete") {

        if (!confirm(`Delete trip ${trip.id}?`)) return;

        const previousTrips = [...trips];
        const previousVehicles = [...vehicles];

        trips = trips.filter(item => item.id !== id);

        syncVehicleStatuses();

        if (!saveTrips() || !saveVehicles()) {

            trips = previousTrips;
            vehicles = previousVehicles;

            saveTrips();
            saveVehicles();

            return;
        }

        refreshApplication();
    }
});


// 22. NAVIGATION

const moduleDescriptions = {
    drivers: "Manage driver profiles and assignments.",
    dispatch: "Allocate vehicles and drivers to transport orders.",
    fuel: "Monitor fuel purchases and consumption.",
    finance: "Manage company revenue and expenses.",
    reports: "Review company operational performance."
};

function navigateTo(page) {

    state.currentPage = page;

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    elements.dashboardPage.hidden = page !== "dashboard";
    elements.fleetPage.hidden = page !== "fleet";
    elements.tripsPage.hidden = page !== "trips";

    elements.modulePage.hidden =
        page === "dashboard" ||
        page === "fleet" ||
        page === "trips";

    if (page === "dashboard") {

        elements.pageTitle.textContent = "Dashboard";

    } else if (page === "fleet") {

        elements.pageTitle.textContent = "Fleet Management";
        renderVehicles();

    } else if (page === "trips") {

        elements.pageTitle.textContent = "Trip Management";
        renderTrips();

    } else {

        elements.pageTitle.textContent =
            page.charAt(0).toUpperCase() + page.slice(1);

        elements.moduleHeading.textContent =
            elements.pageTitle.textContent;

        elements.moduleDescription.textContent =
            moduleDescriptions[page] || "Module under development.";
    }

    if (window.innerWidth <= 750) {
        elements.sidebar.classList.remove("open");
    }
}


// 23. NAVIGATION EVENTS

document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });

});


// 24. VEHICLE MODAL CONTROLS

elements.addVehicleBtn.addEventListener("click", () => {
    openVehicleForm();
});

elements.closeModal.addEventListener("click", closeVehicleForm);
elements.cancelModal.addEventListener("click", closeVehicleForm);

elements.vehicleModal.addEventListener("click", event => {
    if (event.target === elements.vehicleModal) {
        closeVehicleForm();
    }
});


// 25. TRIP MODAL CONTROLS

elements.addTripBtn.addEventListener("click", () => {

    const available = vehicles.some(vehicle =>
        vehicle.status === "Available"
    );

    if (!available) {
        alert("There are no available vehicles. Check your fleet first.");
        return;
    }

    openTripForm();
});

elements.closeTripModal.addEventListener("click", closeTripForm);
elements.cancelTripModal.addEventListener("click", closeTripForm);

elements.tripModal.addEventListener("click", event => {

    if (event.target === elements.tripModal) {
        closeTripForm();
    }

});


// 26. SEARCH AND FILTER

elements.vehicleSearch.addEventListener("input", renderVehicles);
elements.statusFilter.addEventListener("change", renderVehicles);

elements.tripSearch.addEventListener("input", renderTrips);
elements.tripStatusFilter.addEventListener("change", renderTrips);


// 27. MOBILE MENU

elements.menuToggle.addEventListener("click", () => {
    elements.sidebar.classList.toggle("open");
});


// 28. ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeVehicleForm();
        closeTripForm();
    }

});


// 29. REFRESH APPLICATION

function refreshApplication() {
    renderDashboard();
    renderVehicles();
    renderTrips();
}


// 30. CURRENT DATE

elements.currentDate.textContent =
    new Intl.DateTimeFormat("en-KE", {
        dateStyle: "full"
    }).format(new Date());


// 31. START APPLICATION

refreshApplication();

console.log("GIRGIIR Transport Management System started.");

