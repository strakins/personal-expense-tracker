// Expense Tracker JavaScript

const expenses = [
  { name: "Lunch", amount: 2500, category: "Food" },
  { name: "Transport", amount: 1500, category: "Transport" },
  { name: "Books", amount: 5000, category: "Education" },
  { name: "Groceries", amount: 3500, category: "Food" },
];

// adding expense to the list
function addExpense(name, amount, category) {
  expenses.push({ name, amount, category });
  console.log(
    `Added expense: ${name}, Amount: ${amount}, Category: ${category}`,
  );
}

addExpense("Movie Ticket", 1200, "Entertainment");

// displaying all expenses
const displayExpenses = function () {
  console.log("Expenses List:");
  expenses.forEach((expense, index) => {
    console.log(
      `${index + 1}. ${expense.name} - ${expense.amount} (${expense.category})`,
    );
  });
};

console.log(displayExpenses());
