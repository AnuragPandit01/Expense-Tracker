document.addEventListener("DOMContentLoaded", function () {
  const expenseForm = document.getElementById("expense-form"); // ✅ fixed id typo
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const expenseList = document.getElementById("expense-list");
  const totalAmountDisplay = document.getElementById("total-amount");

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let totalAmount = calculateTotal();

  renderExpenses();
  updateTotal();

  // ✅ Handle form submission
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value.trim());

    if (name !== "" && !isNaN(amount) && amount > 0) {
      const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
      };
      expenses.push(newExpense);
      saveExpensesToLocal();
      renderExpenses();
      updateTotal();

      // Clear inputs
      expenseNameInput.value = "";
      expenseAmountInput.value = "";
    }
  });

  // ✅ Render expenses
  function renderExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense) => {
      const li = document.createElement("li");
      li.className =
        "flex justify-between items-center bg-white shadow-md rounded-lg px-4 py-3 hover:scale-[1.02] transition";

      li.innerHTML = `
        <span class="font-medium text-gray-800">
          <i class="fa-solid fa-receipt text-orange-500 mr-2"></i>
          ${expense.name} - $${expense.amount.toFixed(2)}
        </span>
        <button data-id="${expense.id}" 
          class="text-red-500 hover:text-red-700 transition transform hover:scale-110">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;
      expenseList.appendChild(li);
    });
  }

  // ✅ Calculate total
  function calculateTotal() {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }

  // ✅ Save to localStorage
  function saveExpensesToLocal() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }

  // ✅ Update total
  function updateTotal() {
    totalAmount = calculateTotal();
    totalAmountDisplay.textContent = totalAmount.toFixed(2);
  }

  // ✅ Delete expense
  expenseList.addEventListener("click", (e) => {
    if (e.target.closest("button")) {
      const id = parseInt(e.target.closest("button").getAttribute("data-id"));
      expenses = expenses.filter((expense) => expense.id !== id);
      saveExpensesToLocal();
      renderExpenses();
      updateTotal();
    }
  });
});
