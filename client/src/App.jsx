
import { useState, useEffect } from "react";
import "./App.css";

// Import our components
import Header from "./components/Header.jsx";
import SummaryCard from "./components/summaryCard.jsx";
import ExpenseForm from "./components/expenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";

// Import API service functions
import {
  getExpenses,
  addExpense,
  deleteExpense
} from "./services/expenseService.js";

function App() {
  // Store expenses retrieved from PostgreSQL
  const [expenses, setExpenses] = useState([]);

  // Store form input values
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Calculate total expenses
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  // Fetch expenses when the application loads
  useEffect(() => {
    fetchExpenses();
  }, []);

  // Retrieve expenses from the backend
  async function fetchExpenses() {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
      alert("Unable to load expenses!");
    }
  }

  // Add a new expense
  async function handleAddExpense() {
    // Check whether all fields are filled
    if (!title.trim() || !amount || !category) {
      alert("Please fill in all fields!");
      return;
    }

    // Validate the amount
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert("Please enter a valid amount!");
      return;
    }

    // Prepare expense data
    const newExpense = {
      title: title.trim(),
      amount: Number(amount),
      category: category
    };

    try {
      // Save the expense in PostgreSQL through the API
      const savedExpense = await addExpense(newExpense);

      // Update the frontend with the saved database record
      setExpenses((previousExpenses) => [
        savedExpense,
        ...previousExpenses
      ]);

      // Clear the form
      setTitle("");
      setAmount("");
      setCategory("");

    } catch (error) {
      console.error("Error adding expense:", error);
      alert("Unable to add expense!");
    }
  }

  // Delete an expense
  async function handleDeleteExpense(id) {
    try {
      // Delete the expense from PostgreSQL
      await deleteExpense(id);

      // Update the frontend after successful deletion
      setExpenses((previousExpenses) =>
        previousExpenses.filter((expense) => expense.id !== id)
      );

    } catch (error) {
      console.error("Error deleting expense:", error);
      alert("Unable to delete expense!");
    }
  }

  return (
    <div className="app-container">

      <Header />

      <main className="dashboard">

        <SummaryCard total={total} />

        <ExpenseForm
          title={title}
          setTitle={setTitle}
          amount={amount}
          setAmount={setAmount}
          category={category}
          setCategory={setCategory}
          onAddExpense={handleAddExpense}
        />

        <ExpenseList
          expenses={expenses}
          onDeleteExpense={handleDeleteExpense}
        />

      </main>
    </div>
  );
}

export default App;
