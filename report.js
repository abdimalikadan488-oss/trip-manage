
/* =========================================
   GIRGIIR - PHASE 8
   REPORTS AND ANALYTICS
========================================= */

const REPORT_KEYS = {
    vehicles: "girgiirVehicles",
    drivers: "girgiirDrivers",
    dispatches: "girgiirDispatches",
    trips: "girgiirTrips",
    finance: "girgiirFinance",
    fuel: "girgiirFuel"
};

function reportRead(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function reportMoney(value) {
    return "KES " + Number(value || 0).toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function reportEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function reportDate(value) {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function reportNumber(value) {
    return Number(value) || 0;
}

function reportGetDate(record) {
    return reportDate(
        record.date ||
        record.startDate ||
        record.createdAt ||
        record.transactionDate
    );
}

function reportGetAmount(record) {
    return reportNumber(
        record.amount ??
        record.total ??
        record.totalCost ??
        record.cost ??
        record.charge ??
        record.revenue
    );
}

function reportIsIncome(record) {
    const type = String(record.type || "").toLowerCase();
    return type === "income" || type === "revenue";
}

function reportIsExpense(record) {
    const type = String(record.type || "").toLowerCase();
    return type === "expense" || type === "expenses";
}

function reportGetStatus(record) {
    return String(record.status || "Unknown").toLowerCase();
}

/* =========================================
   CREATE REPORTS PAGE
========================================= */

const reportsPage = document.createElement("section");
reportsPage.id = "reportsPage";
reportsPage.className = "reports-page";

reportsPage.innerHTML = `
    <div class="reports-heading">
        <div>
            <h1>Reports & Analytics</h1>
            <p>Monitor the performance of your transport business.</p>
        </div>

        <button id="exportReportsBtn" class="report-export-btn">
            Export CSV
        </button>
    </div>

    <div class="report-filter">
        <div>
            <label>From date</label>
            <input type="date" id="reportFromDate">
        </div>

        <div>
            <label>To date</label>
            <input type="date" id="reportToDate">
        </div>

        <button id="generateReportBtn">
            Generate Report
        </button>

        <button id="resetReportBtn" class="report-reset-btn">
            Reset
        </button>
    </div>

    <div id="reportMessage" class="report-message"></div>

    <h2>Financial Overview</h2>

    <div class="report-cards">
        <div class="report-card">
            <span>Total Income</span>
            <h3 id="reportIncome">KES 0</h3>
        </div>

        <div class="report-card">
            <span>Total Expenses</span>
            <h3 id="reportExpenses">KES 0</h3>
        </div>

        <div class="report-card">
            <span>Net Balance</span>
            <h3 id="reportBalance">KES 0</h3>
        </div>

        <div class="report-card">
            <span>Fuel Expenditure</span>
            <h3 id="reportFuelCost">KES 0</h3>
        </div>
    </div>

    <h2>Operations Overview</h2>

    <div class="report-cards">
        <div class="report-card">
            <span>Total Vehicles</span>
            <h3 id="reportVehicles">0</h3>
        </div>

        <div class="report-card">
            <span>Available Vehicles</span>
            <h3 id="reportAvailable">0</h3>
        </div>

        <div class="report-card">
            <span>Total Drivers</span>
            <h3 id="reportDrivers">0</h3>
        </div>

        <div class="report-card">
            <span>Completed Dispatches</span>
            <h3 id="reportCompleted">0</h3>
        </div>
    </div>

    <h2>Fuel Performance</h2>

    <div class="report-table-container">
        <table>
            <thead>
                <tr>
                    <th>Fuel Records</th>
                    <th>Total Litres</th>
                    <th>Total Cost</th>
                    <th>Average Price/Litre</th>
                </tr>
            </thead>

            <tbody id="fuelReportBody"></tbody>
        </table>
    </div>

    <h2>Finance Transactions</h2>

    <div class="report-table-container">
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Amount</th>
                </tr>
            </thead>

            <tbody id="financeReportBody"></tbody>
        </table>
    </div>

    <h2>Dispatch Performance</h2>

    <div class="report-table-container">
        <table>
            <thead>
                <tr>
                    <th>Dispatch ID</th>
                    <th>Customer</th>
                    <th>Vehicle</th>
                    <th>Destination</th>
                    <th>Status</th>
                </tr>
            </thead>

            <tbody id="dispatchReportBody"></tbody>
        </table>
    </div>
`;

const reportsContainer = document.querySelector(".page-content");

if (reportsContainer && !document.getElementById("reportsPage")) {
    reportsContainer.appendChild(reportsPage);
}

/* =========================================
   FILTER REPORT DATA
========================================= */

let currentReportData = {};

function getReportData() {
    const from = document.getElementById("reportFromDate").value;
    const to = document.getElementById("reportToDate").value;

    if (from && to && from > to) {
        alert("The start date cannot be after the end date.");
        return null;
    }

    const all = {
        vehicles: reportRead(REPORT_KEYS.vehicles),
        drivers: reportRead(REPORT_KEYS.drivers),
        dispatches: reportRead(REPORT_KEYS.dispatches),
        trips: reportRead(REPORT_KEYS.trips),
        finance: reportRead(REPORT_KEYS.finance),
        fuel: reportRead(REPORT_KEYS.fuel)
    };

    function inDateRange(record) {
        const date = reportGetDate(record);

        // Records without dates are excluded when a date filter is used.
        if (!from && !to) return true;
        if (!date) return false;
        if (from && date < from) return false;
        if (to && date > to) return false;

        return true;
    }

    return {
        vehicles: all.vehicles,
        drivers: all.drivers,
        dispatches: all.dispatches.filter(inDateRange),
        trips: all.trips.filter(inDateRange),
        finance: all.finance.filter(inDateRange),
        fuel: all.fuel.filter(inDateRange)
    };
}

/* =========================================
   GENERATE REPORT
========================================= */

function generateGIRGIIRReport() {
    const data = getReportData();

    if (!data) return;

    currentReportData = data;

    const income = data.finance
        .filter(reportIsIncome)
        .reduce((sum, item) => sum + reportGetAmount(item), 0);

    const expenses = data.finance
        .filter(reportIsExpense)
        .reduce((sum, item) => sum + reportGetAmount(item), 0);

    const fuelCost = data.fuel.reduce((sum, item) => {
        return sum + reportNumber(
            item.totalCost ?? item.cost ?? item.amount
        );
    }, 0);

    const litres = data.fuel.reduce((sum, item) => {
        return sum + reportNumber(item.litres);
    }, 0);

    const completed = data.dispatches.filter(item =>
        reportGetStatus(item) === "completed"
    ).length;

    const available = data.vehicles.filter(item =>
        reportGetStatus(item) === "available"
    ).length;

    document.getElementById("reportIncome").textContent =
        reportMoney(income);

    document.getElementById("reportExpenses").textContent =
        reportMoney(expenses);

    document.getElementById("reportBalance").textContent =
        reportMoney(income - expenses);

    document.getElementById("reportFuelCost").textContent =
        reportMoney(fuelCost);

    document.getElementById("reportVehicles").textContent =
        data.vehicles.length;

    document.getElementById("reportAvailable").textContent =
        available;

    document.getElementById("reportDrivers").textContent =
        data.drivers.length;

    document.getElementById("reportCompleted").textContent =
        completed;

    /* Fuel table */

    document.getElementById("fuelReportBody").innerHTML = `
        <tr>
            <td>${data.fuel.length}</td>
            <td>${litres.toLocaleString("en-KE")} L</td>
            <td>${reportMoney(fuelCost)}</td>
            <td>${litres > 0
                ? reportMoney(fuelCost / litres)
                : reportMoney(0)}</td>
        </tr>
    `;

    /* Finance table */

    const financeBody = document.getElementById("financeReportBody");

    financeBody.innerHTML = data.finance.map(item => `
        <tr>
            <td>${reportEscape(reportGetDate(item) || "No date")}</td>
            <td>${reportEscape(item.type || "Unknown")}</td>
            <td>${reportEscape(item.category || "Other")}</td>
            <td>${reportEscape(item.description || item.reference || "-")}</td>
            <td>${reportMoney(reportGetAmount(item))}</td>
        </tr>
    `).join("") || `
        <tr><td colspan="5">No finance records found.</td></tr>
    `;

    /* Dispatch table */

    const dispatchBody = document.getElementById("dispatchReportBody");

    dispatchBody.innerHTML = data.dispatches.map(item => `
        <tr>
            <td>${reportEscape(item.id || item.dispatchId || "-")}</td>
            <td>${reportEscape(item.customer || "-")}</td>
            <td>${reportEscape(item.vehicle || item.vehicleId || "-")}</td>
            <td>${reportEscape(item.destination || "-")}</td>
            <td>${reportEscape(item.status || "Unknown")}</td>
        </tr>
    `).join("") || `
        <tr><td colspan="5">No dispatch records found.</td></tr>
    `;

    document.getElementById("reportMessage").textContent =
        "Report generated successfully.";
}

/* =========================================
   EXPORT CSV FOR EXCEL
========================================= */

function exportGIRGIIRReport() {
    const data = currentReportData;

    if (!data || !data.finance) {
        generateGIRGIIRReport();
    }

    const rows = [
        ["GIRGIIR TRANSPORT REPORT"],
        ["Generated", new Date().toLocaleString()],
        [],
        ["FINANCE"],
        ["Date", "Type", "Category", "Description", "Amount"]
    ];

    currentReportData.finance.forEach(item => {
        rows.push([
            reportGetDate(item),
            item.type || "",
            item.category || "",
            item.description || item.reference || "",
            reportGetAmount(item)
        ]);
    });

    rows.push([]);
    rows.push(["FUEL REPORT"]);
    rows.push(["Date", "Vehicle", "Litres", "Total Cost", "Odometer"]);

    currentReportData.fuel.forEach(item => {
        rows.push([
            reportGetDate(item),
            item.vehicle || item.vehicleId || "",
            item.litres || 0,
            item.totalCost ?? item.cost ?? item.amount ?? 0,
            item.odometer || ""
        ]);
    });

    rows.push([]);
    rows.push(["DISPATCH REPORT"]);
    rows.push(["ID", "Customer", "Vehicle", "Destination", "Status"]);

    currentReportData.dispatches.forEach(item => {
        rows.push([
            item.id || item.dispatchId || "",
            item.customer || "",
            item.vehicle || item.vehicleId || "",
            item.destination || "",
            item.status || ""
        ]);
    });

    const csv = rows.map(row =>
        row.map(value => {
            let text = String(value ?? "");

            if (/^[=+\-@\t\r]/.test(text)) {
                text = "'" + text;
            }

            return '"' + text.replace(/"/g, '""') + '"';
        }).join(",")
    ).join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "GIRGIIR-Transport-Report.csv";
    link.click();

    URL.revokeObjectURL(url);
}

/* =========================================
   RESET REPORT FILTER
========================================= */

function resetGIRGIIRReport() {
    document.getElementById("reportFromDate").value = "";
    document.getElementById("reportToDate").value = "";

    generateGIRGIIRReport();
}

/* =========================================
   BUTTON EVENTS
========================================= */

document.getElementById("generateReportBtn")
    .addEventListener("click", generateGIRGIIRReport);

document.getElementById("exportReportsBtn")
    .addEventListener("click", exportGIRGIIRReport);

document.getElementById("resetReportBtn")
    .addEventListener("click", resetGIRGIIRReport);

/* =========================================
   NAVIGATION
========================================= */

document.querySelectorAll('.nav-link[data-page="reports"]')
    .forEach(button => {
        button.addEventListener("click", function () {
            document.querySelectorAll(
                "#modulePage, #dispatchPage, #driversPage, " +
                "#financePage, #fuelPage, #reportsPage"
            ).forEach(page => {
                if (page) page.style.display = "none";
            });

            const target = document.getElementById("reportsPage");

            if (target) {
                target.style.display = "block";
                generateGIRGIIRReport();
            }
        });
    });

/* Initial report */

generateGIRGIIRReport();
