import React from "react";

function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="expense-table">
      <h2>Recent Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.title}</td>
              <td>{expense.category}</td>
              <td>₹{expense.amount}</td>
              <td>{expense.date}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteExpense(expense.id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;