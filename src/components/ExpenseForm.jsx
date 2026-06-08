function ExpenseForm() {
  return (
    <div>
      <h2>Add Expense</h2>

      <input
        type="text"
        placeholder="Expense Name"
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
      />

      <br /><br />

      <select>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <br /><br />

      <button>Add Expense</button>
    </div>
  );
}

export default ExpenseForm;