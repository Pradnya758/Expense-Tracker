import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = () => {
    if (!expenseName || !amount) return;

    const newExpense = {
      name: expenseName,
      amount: amount,
      category: category,
    };

    addExpense(newExpense);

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
        Add Expense
      </button>
    </div>
  );
}

export default ExpenseForm;