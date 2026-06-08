import { useState, useEffect } from "react";

function ExpenseForm({
  addExpense,
  updateExpense,
  expenses,
  editingIndex,
}) {
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  useEffect(() => {
    if (editingIndex !== null) {
      const expense = expenses[editingIndex];

      setExpenseName(expense.name);
      setAmount(expense.amount);
      setCategory(expense.category);
    }
  }, [editingIndex, expenses]);

  const handleSubmit = () => {
    if (!expenseName || !amount) return;

    const newExpense = {
      name: expenseName,
      amount: amount,
      category: category,
    };

    if (editingIndex !== null) {
      updateExpense(newExpense);
    } else {
      addExpense(newExpense);
    }

    setExpenseName("");
    setAmount("");
    setCategory("Food");
  };

  return (
    <div>
      <h2>Add Expense</h2>

      <input
        type="text"
        placeholder="Expense Name"
        value={expenseName}
        onChange={(e) =>
          setExpenseName(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) =>
          setAmount(e.target.value)
        }
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <button onClick={handleSubmit}>
        {editingIndex !== null
          ? "Save Changes"
          : "Add Expense"}
      </button>
    </div>
  );
}

export default ExpenseForm;