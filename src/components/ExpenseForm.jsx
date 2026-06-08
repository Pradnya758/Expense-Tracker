function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      <h2>Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        expenses.map((expense, index) => (
          <div
            key={index}
            className="expense-card"
          >
            <p>
              <strong>{expense.name}</strong>
            </p>

            <p>₹{expense.amount}</p>

            <p>{expense.category}</p>

            <button
              onClick={() =>
                deleteExpense(index)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;