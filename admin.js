
/* =====================================
   GIRGIIR ADMINISTRATOR DASHBOARD
===================================== */

const AdminDashboard = {

    // Read saved information from browser storage
    getData(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch (error) {
            console.error("Error reading " + key, error);
            return [];
        }
    },

    // Format money
    money(amount) {
        return "KES " + Number(amount || 0).toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    },

    // Get an amount from a finance record
    amount(record) {
        return Number(record.amount || record.total || 0);
    },

    // Build administrator dashboard
    render() {
        const dashboard = document.getElementById("dashboardPage");

        if (!dashboard) {
            console.error("GIRGIIR dashboardPage was not found.");
            return;
        }

        // Read GIRGIIR records
        const vehicles = this.getData("girgiirVehicles");
        const drivers = this.getData("girgiirDrivers");
        const dispatches = this.getData("girgiirDispatches");
        const trips = this.getData("girgiirTrips");
        const finance = this.getData("girgiirFinance");
        const fuel = this.getData("girgiirFuel");
        const notifications = this.getData("girgiirNotifications");

        // Fleet calculations
        const availableVehicles = vehicles.filter(vehicle =>
            String(vehicle.status || "").toLowerCase() === "available"
        ).length;

        const vehiclesOnTrip = vehicles.filter(vehicle =>
            ["on trip", "on-trip", "dispatched"].includes(
                String(vehicle.status || "").toLowerCase()
            )
        ).length;

        // Trip calculations
        const activeTrips = trips.filter(trip =>
            ["active", "in progress", "ongoing"].includes(
                String(trip.status || "").toLowerCase()
            )
        ).length;

        // Dispatch calculations
        const activeDispatches = dispatches.filter(dispatch =>
            ["pending", "dispatched"].includes(
                String(dispatch.status || "").toLowerCase()
            )
        ).length;

        // Finance calculations
        const revenue = finance
            .filter(record =>
                String(record.type || "").toLowerCase() === "income"
            )
            .reduce((sum, record) => sum + this.amount(record), 0);

        const expenses = finance
            .filter(record =>
                String(record.type || "").toLowerCase() === "expense"
            )
            .reduce((sum, record) => sum + this.amount(record), 0);

        const balance = revenue - expenses;

        // Fuel calculations
        const fuelCost = fuel.reduce((sum, record) => {
            return sum + Number(record.totalCost || record.total || 0);
        }, 0);

        // Notification calculations
        const unreadNotifications = notifications.filter(item =>
            !item.read
        ).length;

        // Create administrator dashboard
        let adminSection = document.getElementById("adminDashboardSection");

        if (!adminSection) {
            adminSection = document.createElement("section");
            adminSection.id = "adminDashboardSection";
            dashboard.appendChild(adminSection);
        }

        adminSection.innerHTML = `
            <div class="admin-heading">
                <div>
                    <h2>Administrator Control Centre</h2>
                    <p>GIRGIIR Transport Management Overview</p>
                </div>

                <button onclick="AdminDashboard.refresh()">
                    Refresh Dashboard
                </button>
            </div>

            <div class="admin-kpi-grid">

                <article class="admin-card">
                    <span>Total Vehicles</span>
                    <h2>${vehicles.length}</h2>
                    <small>${availableVehicles} available</small>
                </article>

                <article class="admin-card">
                    <span>Vehicles on Trip</span>
                    <h2>${vehiclesOnTrip}</h2>
                    <small>Currently operating</small>
                </article>

                <article class="admin-card">
                    <span>Registered Drivers</span>
                    <h2>${drivers.length}</h2>
                    <small>Driver records</small>
                </article>

                <article class="admin-card">
                    <span>Active Trips</span>
                    <h2>${activeTrips}</h2>
                    <small>${trips.length} total trip records</small>
                </article>

                <article class="admin-card">
                    <span>Active Dispatches</span>
                    <h2>${activeDispatches}</h2>
                    <small>${dispatches.length} total dispatch records</small>
                </article>

                <article class="admin-card">
                    <span>Unread Notifications</span>
                    <h2>${unreadNotifications}</h2>
                    <small>Require attention</small>
                </article>

            </div>

            <div class="admin-finance-grid">

                <article class="admin-finance-card">
                    <span>Total Recorded Revenue</span>
                    <h2>${this.money(revenue)}</h2>
                </article>

                <article class="admin-finance-card">
                    <span>Total Recorded Expenses</span>
                    <h2>${this.money(expenses)}</h2>
                </article>

                <article class="admin-finance-card">
                    <span>Recorded Net Balance</span>
                    <h2>${this.money(balance)}</h2>
                </article>

                <article class="admin-finance-card">
                    <span>Recorded Fuel Cost</span>
                    <h2>${this.money(fuelCost)}</h2>
                </article>

            </div>

            <div class="admin-bottom-grid">

                <article class="admin-panel">
                    <h3>Fleet Status</h3>

                    <p>Total vehicles:
                        <strong>${vehicles.length}</strong>
                    </p>

                    <p>Available:
                        <strong>${availableVehicles}</strong>
                    </p>

                    <p>On trip:
                        <strong>${vehiclesOnTrip}</strong>
                    </p>
                </article>

                <article class="admin-panel">
                    <h3>Business Operations</h3>

                    <p>Total trips:
                        <strong>${trips.length}</strong>
                    </p>

                    <p>Total dispatches:
                        <strong>${dispatches.length}</strong>
                    </p>

                    <p>Registered drivers:
                        <strong>${drivers.length}</strong>
                    </p>
                </article>

            </div>

            <p class="admin-note">
                Figures are calculated from records saved in this browser.
                This is an administrative overview, not an audited financial report.
            </p>
        `;
    },

    refresh() {
        this.render();
    }
};


// Load dashboard when page is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        AdminDashboard.render();
    });
} else {
    AdminDashboard.render();
}
