let income = Number(localStorage.getItem("income")) || 0;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let total = 0;

function saveData() {
    localStorage.setItem("income", income);
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if (name.trim() === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    expenses.push({
        name: name,
        amount: amount,
        date: new Date().toISOString().slice(0, 10)
    });

    saveData();
    showExpenses();
    updateBalance();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    showMonthlyReport();
    });

    saveData();
    showExpenses();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function addIncome() {
    let amount = Number(document.getElementById("incomeAmount").value);

    if (amount <= 0) {
        alert("Please enter valid income");
        return;
    }

    income = amount;

    saveData();
    updateBalance();

    document.getElementById("incomeAmount").value = "";

    alert("Income added successfully!");
}

function showExpenses() {
    let list = document.getElementById("expenseList");

    list.innerHTML = "";
    total = 0;

    expenses.forEach(function(expense, index) {
        total = total + expense.amount;

        let item = document.createElement("li");
        let text = document.createElement("span");

        text.textContent = expense.name + " - ₹" + expense.amount + " ";

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            expenses.splice(index, 1);
            saveData();
            showExpenses();
        };
        let editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.className = "edit-btn";

editBtn.onclick = function() {
    let newName = prompt("Edit Expense Name:", expense.name);
    if (newName === null) return;

    let newAmount = prompt("Edit Amount:", expense.amount);
    if (newAmount === null) return;

    if (newName.trim() === "" ||
        !Number.isFinite(Number(newAmount)) ||
        Number(newAmount) <= 0) {
        alert("Invalid details");
        return;
    }

    expense.name = newName.trim();
    expense.amount = Number(newAmount);

    saveData();
    showExpenses();
};

        item.appendChild(text);
        item.appendChild(editBtn);
        item.appendChild(deleteBtn);

        list.appendChild(item);
    });

    updateBalance();
}

function updateBalance() {
    document.getElementById("incomeDisplay").textContent =
        "₹" + income;

    document.getElementById("totalExpense").textContent =
        "₹" + total;

    document.getElementById("balance").textContent =
        "₹" + (income - total);
}

// Page load hone par saved data dikhana
showExpenses();
function resetAll() {
    if (confirm("Are you sure you want to reset all data?")) {
        income = 0;
        expenses = [];
        total = 0;

        saveData();
        showExpenses();

        alert("All data reset successfully!");
    }
}function selectCategory(category) {
    document.getElementById("expenseName").value = category;
}
function backupData() {
    function backupData() {
    const backup = {
        income: income,
        expenses: expenses
    };

    const data = JSON.stringify(backup, null, 2);

    const blob = new Blob([data], {
        type: "application/json"
    });

    const file = new File(
        [blob],
        "PocketTrack-Backup.json",
        { type: "application/json" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "PocketTrack-Backup.json";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    alert("Backup download started!");
}
}


function restoreData() {
    const fileInput = document.getElementById("restoreFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a backup file!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        try {
            const backup = JSON.parse(event.target.result);

            if (
                typeof backup.income !== "number" ||
                !Array.isArray(backup.expenses) ||
                !backup.expenses.every(item =>
                    item &&
                    typeof item.name === "string" &&
                    typeof item.amount === "number" &&
                    Number.isFinite(item.amount)
                )
            ) {
                throw new Error("Invalid backup");
            }

            income = backup.income;
            expenses = backup.expenses;

            saveData();
            showExpenses();
            updateBalance();

            alert("Data Restored Successfully!");
        } catch (error) {
            alert("Invalid Backup File!");
        }
    };

    reader.readAsText(file);
}
function showMonthlyReport() {
    const selectedMonth = document.getElementById("reportMonth").value;
    const monthlyList = document.getElementById("monthlyExpenseList");
    const monthlyTotal = document.getElementById("monthlyTotal");

    monthlyList.innerHTML = "";

    if (!selectedMonth) {
        monthlyTotal.textContent = "Total: ₹0";
        return;
    }

    const filteredExpenses = expenses.filter(expense => {
        return expense.date &&
            expense.date.startsWith(selectedMonth);
    });

    let total = 0;

    filteredExpenses.forEach(expense => {
        total += Number(expense.amount);

        const li = document.createElement("li");
        li.textContent = `${expense.name} - ₹${expense.amount}`;
        monthlyList.appendChild(li);
    });

    monthlyTotal.textContent = `Total: ₹${total}`;

    if (filteredExpenses.length === 0) {
        monthlyList.innerHTML = "<li>No expenses this month.</li>";
    }
}
