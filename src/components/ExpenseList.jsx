function ExpenseList({ expenses }) {
  return (
    <div>
      <h2>Expenses</h2>

      {expenses.map((expense, index) => (
        <div key={index}>
          {expense.name} - ₹{expense.amount} - {expense.category}
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;