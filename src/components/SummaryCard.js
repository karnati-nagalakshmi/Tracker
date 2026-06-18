import React from "react";

function SummaryCard({ total, count }) {
  return (
    <div className="summary-container">
      <div className="card">
        <h3>Total Expense</h3>
        <h2>₹{total}</h2>
      </div>

      <div className="card">
        <h3>Total Transactions</h3>
        <h2>{count}</h2>
      </div>
    </div>
  );
}

export default SummaryCard;