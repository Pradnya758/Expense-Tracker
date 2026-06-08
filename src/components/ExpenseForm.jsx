import { useState } from "react";

function ExpenseForm( { addExpense}) {
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const handleSubmit = () => {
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
        onChange={(e) => setExpenseName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <br /><br />

      <button onClick={handleSubmit}>
  Add Expense
</button>
    </div>
  );
}

export default ExpenseForm;