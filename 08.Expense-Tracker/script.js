const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseDate = document.getElementById("expenseDate");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const monthFilter = document.getElementById("monthFilter");
const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("totalExpense");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

renderExpenses(expenses);

addExpenseBtn.addEventListener("click", function () {

    const name = expenseName.value.trim();
    const amount = expenseAmount.value;
    const date = expenseDate.value;

    if (name === "" || amount === "" || date === "") {
        alert("Please fill all fields.");
        return;
    }

    expenses.push({
        name,
        amount: Number(amount),
        date
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    expenseName.value = "";
    expenseAmount.value = "";
    expenseDate.value = "";

    applyFilter();

});

monthFilter.addEventListener("change", applyFilter);

function applyFilter() {

    const selectedMonth = monthFilter.value;

    const filteredExpenses = expenses.filter(function (expense) {

        if (selectedMonth === "all") {
            return true;
        }

        const month = new Date(expense.date).getMonth();

        return month === Number(selectedMonth);

    });

    renderExpenses(filteredExpenses);

}

function renderExpenses(expenseArray) {

    expenseList.innerHTML = "";

    let total = 0;

    if (expenseArray.length === 0) {

        expenseList.innerHTML = `
            <p class="text-red-500">
                No Expenses Found
            </p>
        `;

        totalExpense.textContent = "Total: ₹0";

        return;
    }

    expenseArray.forEach(function (expense) {

        total += expense.amount;

        const card = document.createElement("div");

        card.className = "border rounded p-4";

        card.innerHTML = `
            <h2 class="font-bold">${expense.name}</h2>
            <p>Amount: ₹${expense.amount}</p>
            <p>Date: ${expense.date}</p>
        `;

        expenseList.appendChild(card);

    });

    totalExpense.textContent = `Total: ₹${total}`;

}