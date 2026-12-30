
"use strict";

// ==========================================
// GIRGIIR PHASE 6 - FINANCE MANAGEMENT
// ==========================================

// 1. LOAD FINANCIAL RECORDS

function loadGirgiirFinance() {
    try {
        const saved = localStorage.getItem("girgiirFinance");

        if (saved === null) return [];

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed : [];

    } catch (error) {
        console.error("Finance loading error:", error);
        return [];
    }
}

let girgiirFinanceRecords = loadGirgiirFinance();

// 2. SAVE FINANCIAL RECORDS

function saveGirgiirFinance() {
    try {
        localStorage.setItem(
            "girgiirFinance",
            JSON.stringify(girgiirFinanceRecords)
        );

        return true;

    } catch (error) {
        console.error("Finance saving error:", error);
        alert("Unable to save financial records.");
        return false;
    }
}

// 3. CURRENCY FORMATTER

function formatGirgiirMoney(amount) {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 2
    }).format(amount);
}

// 4. GET LOCAL DATE

function getGirgiirLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// 5. CREATE FINANCE PAGE

const financePage = document.createElement("section");

financePage.id = "financePage";
financePage.className = "finance-page";
financePage.hidden = true;

financePage.innerHTML = `

    <div class="finance-header">
        <div>
            <h1>Finance Management</h1>
            <p>Monitor company revenue, expenses and profitability.</p>
        </div>
    </div>

    <!-- FINANCIAL SUMMARY -->

    <div class="finance-statistics">

        <article class="finance-stat-card">
            <span>Total Revenue</span>
            <h2 id="financeRevenue">KES 0</h2>
        </article>

        <article class="finance-stat-card">
            <span>Total Expenses</span>
            <h2 id="financeExpenses">KES 0</h2>
        </article>

        <article class="finance-stat-card">
            <span>Net Profit / Loss</span>
            <h2 id="financeProfit">KES 0</h2>
        </article>

        <article class="finance-stat-card">
            <span>This Month's Revenue</span>
            <h2 id="financeMonthlyRevenue">KES 0</h2>
        </article>

    </div>

    <!-- NEW TRANSACTION -->

    <section class="content-panel finance-form-panel">

        <div class="panel-heading">
            <div>
                <h2>Record Financial Transaction</h2>
                <p>Register company income or expenses.</p>
            </div>
        </div>

        <form id="financeForm">

            <div class="finance-form-grid">

                <div>
                    <label for="financeType">Transaction Type</label>

                    <select id="financeType" required>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                    </select>
                </div>

                <div>
                    <label for="financeCategory">Category</label>

                    <select id="financeCategory" required>
                    </select>
                </div>

                <div>
                    <label for="financeAmount">Amount (KES)</label>

                    <input type="number"
                        id="financeAmount"
                        min="0.01"
                        step="0.01"
                        required
                        placeholder="Enter amount">
                </div>

                <div>
                    <label for="financeDate">Transaction Date</label>

                    <input type="date"
                        id="financeDate"
                        required>
                </div>

                <div>
                    <label for="financeReference">
                        Trip / Invoice Reference
                    </label>

                    <input type="text"
                        id="financeReference"
                        placeholder="e.g. TRP001 or INV001">
                </div>

                <div>
                    <label for="financeDescription">Description</label>

                    <input type="text"
                        id="financeDescription"
                        required
                        placeholder="Explain the transaction">
                </div>

            </div>

            <button type="submit" class="primary-button">
                Save Transaction
            </button>

        </form>

    </section>

    <!-- TRANSACTION RECORDS -->

    <section class="content-panel">

        <div class="panel-heading">
            <div>
                <h2>Financial Transactions</h2>
                <p>View all recorded company transactions.</p>
            </div>
        </div>

        <div class="finance-controls">

            <input type="search"
                id="financeSearch"
                placeholder="Search transactions...">

            <select id="financeFilter">
                <option value="All">All transactions</option>
                <option value="Income">Income</option>
                <option value="Expense">Expenses</option>
            </select>

        </div>

        <div class="table-wrapper">

            <table>
                <thead>
                    <tr>
                        <th>Transaction ID</th>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Reference</th>
                        <th>Amount</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody id="financeTableBody"></tbody>

            </table>

        </div>

        <p id="financeEmpty" class="empty-message" hidden>
            No financial transactions found.
        </p>

    </section>

`;

// INSERT FINANCE PAGE

document.querySelector(".page-content").appendChild(financePage);

// 6. SELECT HTML ELEMENTS

const financeElements = {

    page: financePage,

    form: document.getElementById("financeForm"),

    type: document.getElementById("financeType"),

    category: document.getElementById("financeCategory"),

    amount: document.getElementById("financeAmount"),

    date: document.getElementById("financeDate"),

    reference: document.getElementById("financeReference"),

    description: document.getElementById("financeDescription"),

    search: document.getElementById("financeSearch"),

    filter: document.getElementById("financeFilter"),

    table: document.getElementById("financeTableBody"),

    empty: document.getElementById("financeEmpty"),

    revenue: document.getElementById("financeRevenue"),

    expenses: document.getElementById("financeExpenses"),

    profit: document.getElementById("financeProfit"),

    monthlyRevenue: document.getElementById("financeMonthlyRevenue")

};

// 7. TRANSACTION CATEGORIES

const financeCategories = {

    Income: [
        "Transport Revenue",
        "Delivery Payment",
        "Other Income"
    ],

    Expense: [
        "Fuel",
        "Driver Salary",
        "Vehicle Maintenance",
        "Insurance",
        "Road Charges",
        "Parking",
        "Loading and Offloading",
        "Office Expenses",
        "Other Expenses"
    ]

};

// 8. UPDATE CATEGORY OPTIONS

function updateFinanceCategories() {

    const selectedType = financeElements.type.value;

    financeElements.category.innerHTML = "";

    financeCategories[selectedType].forEach(category => {

        const option = document.createElement("option");

        option.value = category;

        option.textContent = category;

        financeElements.category.appendChild(option);

    });

}

financeElements.type.addEventListener(
    "change",
    updateFinanceCategories
);

// 9. CALCULATE FINANCIAL TOTALS

function calculateGirgiirFinance() {

    const totalRevenue = girgiirFinanceRecords
        .filter(item => item.type === "Income")
        .reduce((total, item) => total + Number(item.amount), 0);

    const totalExpenses = girgiirFinanceRecords
        .filter(item => item.type === "Expense")
        .reduce((total, item) => total + Number(item.amount), 0);

    const netProfit = totalRevenue - totalExpenses;

    const currentMonth = getGirgiirLocalDate().slice(0, 7);

    const monthlyRevenue = girgiirFinanceRecords
        .filter(item =>
            item.type === "Income" &&
            item.date.startsWith(currentMonth)
        )
        .reduce((total, item) => total + Number(item.amount), 0);

    financeElements.revenue.textContent =
        formatGirgiirMoney(totalRevenue);

    financeElements.expenses.textContent =
        formatGirgiirMoney(totalExpenses);

    financeElements.profit.textContent =
        formatGirgiirMoney(netProfit);

    financeElements.profit.classList.toggle(
        "finance-loss",
        netProfit < 0
    );

    financeElements.monthlyRevenue.textContent =
        formatGirgiirMoney(monthlyRevenue);

}

// 10. GENERATE TRANSACTION ID

function generateFinanceId() {

    return "FIN" + Date.now();

}

// 11. DISPLAY TRANSACTIONS

function renderGirgiirFinance() {

    const search = financeElements.search.value
        .trim()
        .toLowerCase();

    const selectedType = financeElements.filter.value;

    const filtered = girgiirFinanceRecords.filter(item => {

        const searchableText = [

            item.id,
            item.type,
            item.category,
            item.description,
            item.reference,
            item.date

        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(search);

        const matchesType =
            selectedType === "All" ||
            item.type === selectedType;

        return matchesSearch && matchesType;

    });

    financeElements.table.innerHTML = "";

    filtered.forEach(item => {

        const row = document.createElement("tr");

        const values = [

            item.id,

            item.date,

            item.type,

            item.category,

            item.description,

            item.reference || "—",

            formatGirgiirMoney(Number(item.amount))

        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 2) {

                const badge = document.createElement("span");

                badge.className =
                    "status " + item.type.toLowerCase();

                badge.textContent = item.type;

                cell.textContent = "";

                cell.appendChild(badge);

            }

            row.appendChild(cell);

        });

        // DELETE TRANSACTION

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-button";

        deleteButton.dataset.id = item.id;

        deleteButton.dataset.action = "delete";

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        financeElements.table.appendChild(row);

    });

    financeElements.empty.hidden = filtered.length !== 0;

    calculateGirgiirFinance();

}

// 12. SAVE NEW TRANSACTION

financeElements.form.addEventListener("submit", function(event) {

    event.preventDefault();

    const amount = Number(financeElements.amount.value);

    if (!Number.isFinite(amount) || amount <= 0) {

        alert("Enter a valid transaction amount.");

        return;

    }

    const transaction = {

        id: generateFinanceId(),

        type: financeElements.type.value,

        category: financeElements.category.value,

        amount: amount,

        date: financeElements.date.value,

        reference: financeElements.reference.value.trim(),

        description: financeElements.description.value.trim()

    };

    if (!transaction.date || !transaction.description) {

        alert("Please complete all required fields.");

        return;

    }

    girgiirFinanceRecords.push(transaction);

    if (!saveGirgiirFinance()) {

        girgiirFinanceRecords.pop();

        return;

    }

    financeElements.form.reset();

    financeElements.type.value = "Income";

    updateFinanceCategories();

    financeElements.date.value = getGirgiirLocalDate();

    renderGirgiirFinance();

    alert("Financial transaction saved successfully!");

});

// 13. DELETE TRANSACTION

financeElements.table.addEventListener("click", function(event) {

    const button = event.target.closest(
        "button[data-action='delete']"
    );

    if (!button) return;

    const id = button.dataset.id;

    const confirmed = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    const previousRecords = [...girgiirFinanceRecords];

    girgiirFinanceRecords = girgiirFinanceRecords.filter(
        item => item.id !== id
    );

    if (!saveGirgiirFinance()) {

        girgiirFinanceRecords = previousRecords;

        return;

    }

    renderGirgiirFinance();

    alert("Transaction deleted successfully!");

});

// 14. SEARCH AND FILTER

financeElements.search.addEventListener(
    "input",
    renderGirgiirFinance
);

financeElements.filter.addEventListener(
    "change",
    renderGirgiirFinance
);

// 15. NAVIGATION

document.querySelectorAll(".nav-link[data-page]").forEach(button => {

    button.addEventListener("click", function() {

        const page = this.dataset.page;

        financePage.hidden = page !== "finance";

        if (page === "finance") {

            document.getElementById("modulePage").hidden = true;

            renderGirgiirFinance();

        }

    });

});

// 16. INITIALISE FINANCE MODULE

updateFinanceCategories();

financeElements.date.value = getGirgiirLocalDate();

renderGirgiirFinance();

console.log("GIRGIIR Phase 6 Finance Management loaded.");
