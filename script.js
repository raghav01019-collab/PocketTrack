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
        amount: amount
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