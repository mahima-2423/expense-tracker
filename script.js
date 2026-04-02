let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = 0;

// Update UI
function updateUI() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  total = 0;

  expenses.forEach((item, index) => {
    total += item.amount;

    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        ${(item.category || "Other")} | ${item.desc} - ₹${item.amount}
      </span>
      <button class="delete-btn" onclick="deleteExpense(${index})">❌</button>
    `;

    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

// Add Expense
function addExpense() {
  const desc = document.getElementById("desc").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  if (desc === "" || amount === "") return;

  expenses.push({
    desc: desc,
    amount: Number(amount),
    category: category
  });

  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";

  updateUI();
}

// Delete single expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  updateUI();
}

// Clear all expenses
function clearAll() {
  localStorage.clear();
  expenses = [];
  updateUI();
}

// Load saved data on start
updateUI();