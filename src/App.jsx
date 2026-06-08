import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses
      ? JSON.parse(savedExpenses)
      : [];
  });

  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const addExpense = (newExpense) => {
    setExpenses([...expenses, newExpense]);
  };

  const deleteExpense = (indexToDelete) => {
    const updatedExpenses = expenses.filter(
      (_, index) => index !== indexToDelete
    );

    setExpenses(updatedExpenses);

    if (editingIndex === indexToDelete) {
      setEditingIndex(null);
    }
  };

  const editExpense = (index) => {
    setEditingIndex(index);
  };

  const updateExpense = (updatedExpense) => {
    const updatedExpenses = [...expenses];

    updatedExpenses[editingIndex] =
      updatedExpense;

    setExpenses(updatedExpenses);

    setEditingIndex(null);
  };

  const totalAmount = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  return (
    <div className="app-container">
      <h1>Expense Tracker</h1>

      <ExpenseForm
        addExpense={addExpense}
        updateExpense={updateExpense}
        expenses={expenses}
        editingIndex={editingIndex}
      />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
        editExpense={editExpense}
      />

      <h2 className="total">
        Total: ₹{totalAmount}
      </h2>
    </div>
  );
}

export default App;