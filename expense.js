
        const expenses = [
            { name: "Lunch", amount: 2500, category: "Food" },
            { name: "Transport", amount: 1500, category: "Transport" },
            { name: "Books", amount: 5000, category: "Education" },
            { name: "Groceries", amount: 3500, category: "Food" }
        ];

        // Calculate total expenses
        function calculateTotal() {
            let total = 0;

            expenses.forEach(function(expense) {
                total += expense.amount;
            });

            return total;
        }

        // Calculate average expenses
        function calculateAverage() {
            if (expenses.length === 0) {
                return 0;
            }

            return calculateTotal() / expenses.length;
        }

        // Identify highest expense
        function getHighestExpense() {
            if (expenses.length === 0) {
                return null;
            }

            return expenses.reduce(function(highest, expense) {
                return expense.amount > highest.amount
                    ? expense
                    : highest;
            });
        }

        
        const total = calculateTotal();
        const average = calculateAverage();
        const highest = getHighestExpense();

        document.getElementById("total").textContent =
            "Total Spending: ₦" + total.toLocaleString();

        document.getElementById("average").textContent =
            "Average Spending: ₦" + average.toLocaleString();

        document.getElementById("highest").textContent =
            "Highest Expense: " + highest.name +
            " (₦" + highest.amount.toLocaleString() + ")";

