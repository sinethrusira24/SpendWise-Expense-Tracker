function ExpenseList({ expenses, onDeleteExpense }) {
  return (
    <section className="expense-list">
      <h2>Recent Expenses</h2>

      {expenses.length === 0 ? (
        <p className="empty-message">No expenses added yet.</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense-item" key={expense.id}>
            <div className="expense-details">
              <h3>{expense.title}</h3>
              <p>{expense.category}</p>
            </div>

            <strong>Rs. {Number(expense.amount).toFixed(2)}</strong>

            <button
              className="delete-button"
              onClick={() => onDeleteExpense(expense.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </section>
  );
}

export default ExpenseList;