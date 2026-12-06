
// Get HTML elements
const form = document.getElementById("transaction-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const transactionList = document.getElementById("transaction-list");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

// Add transaction
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!title || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now().toString() + Math.random(),
        title: title,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();
    updateDashboard();

    form.reset();
});

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update dashboard
function updateDashboard() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<li class="empty-message">No transactions yet.</li>';
    }

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

        const li = document.createElement("li");

        li.className = transaction.type === "income"
            ? "income-item"
            : "expense-item";

        const info = document.createElement("span");
        info.className = "transaction-info";
        info.textContent = transaction.title;

        const amount = document.createElement("span");
        amount.className = "transaction-amount";

        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent =
            sign + "₹" + transaction.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        li.append(info, amount, deleteButton);
        transactionList.appendChild(li);
    });

    const balance = totalIncome - totalExpense;

    balanceDisplay.textContent = "₹" + balance.toFixed(2);
    incomeDisplay.textContent = "₹" + totalIncome.toFixed(2);
    expenseDisplay.textContent = "₹" + totalExpense.toFixed(2);
}

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    updateDashboard();
}

// Initial dashboard update
updateDashboard();
