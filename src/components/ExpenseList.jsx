import React from "react";

export default function ExpenseList({ items = [], onDelete = () => {}, onEdit = () => {} }) {
  return (
    <div className="card list-card">
      <h3>Transactions</h3>
      <div className="table-wrap">
        <table className="expenses-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th style={{ textAlign: "right" }}>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "18px 0" }}>
                  No transactions
                </td>
              </tr>
            ) : (
              items.map((it) => (
                <tr key={it.id}>
                  <td>{it.date}</td>
                  <td>{it.title}</td>
                  <td>{it.category}</td>
                  <td style={{ textAlign: "right" }}>₹{Number(it.amount).toFixed(2)}</td>
                  <td>
                    <button className="link" onClick={() => onEdit(it)}>
                      Edit
                    </button>
                    <button className="link danger" onClick={() => onDelete(it.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
