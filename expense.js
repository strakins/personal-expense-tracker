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

// calculating total expenses
const calculateTotalExpenses = function () {
  let totalExpenses = 0;
  expenses.forEach((expense) => {
    totalExpenses += expense.amount;
  });
  return totalExpenses;
};

console.log('Total Expenses: $' + calculateTotalExpenses());

// average expense
const calculateAverageExpense = function () {
  const totalExpenses = calculateTotalExpenses();
  const averageExpense = totalExpenses / expenses.length;
  return averageExpense;
};

console.log('Average Expense: $' + calculateAverageExpense());

//most expensive expense
const findMostExpensiveExpense = function () {
  let mostExpensiveExpense = expenses[0];
  expenses.forEach((expense) => {
    if (expense.amount > mostExpensiveExpense.amount) {
      mostExpensiveExpense = expense;
    }
  });
  return (
    "Most Expensive Expense: " +
    mostExpensiveExpense.name +
    " - $" +
    mostExpensiveExpense.amount
  );
}

console.log(findMostExpensiveExpense());

// categorizing expenses
const categorizeExpenses = function () {
  const categorizedExpenses = {}; 
  expenses.forEach((expense) => {
    if (!categorizedExpenses[expense.category]) { // Check if the category already exists in the object
      categorizedExpenses[expense.category] = [];
    }
    categorizedExpenses[expense.category].push(expense);
  });
  return ("Categorized Expenses: " + JSON.stringify(categorizedExpenses)); // Return the categorizedExpenses;
};

console.log(categorizeExpenses());