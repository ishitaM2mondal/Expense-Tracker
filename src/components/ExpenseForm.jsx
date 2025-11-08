import React, { useEffect, useState } from "react";
import { format } from "date-fns";

const DEFAULT_CATEGORIES = ["Food", "Transport", "Shopping", "Rent", "Utilities", "Entertainment", "Other"];

export default function ExpenseForm({ onSave, editingItem, onCancel }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(() => format(new Date(), "yyyy-MM-dd"));
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0]);

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title || "");
      setAmount(editingItem.amount != null ? String(editingItem.amount) : "");
      setDate(editingItem.date || format(new Date(), "yyyy-MM-dd"));
      setCategory(editingItem.category || DEFAULT_CATEGORIES[0]);
    }
  }, [editingItem]);

  function submit(e) {
    e.preventDefault();
    if (!title || !amount || !date) {
      alert("Please fill Title, Amount and Date.");
      return;
    }
    const item = {
      id: editingItem ? editingItem.id : Date.now().toString(),
      title: title.trim(),
      amount: parseFloat(amount),
      date,
      category,
    };
    onSave(item);
    // clear if not editing
    if (!editingItem) {
      setTitle("");
      setAmount("");
      setDate(format(new Date(), "yyyy-MM-dd"));
      setCategory(DEFAULT_CATEGORIES[0]);
    }
  }

  return (
    <form className="card form-card" onSubmit={submit}>
      <h3>{editingItem ? "Edit Expense" : "Add Expense"}</h3>
      <div className="form-row">
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Grocery" />
      </div>

      <div className="form-row">
        <label>Amount (₹)</label>
        <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 499.99" />
      </div>

      <div className="form-row inline">
        <div>
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {DEFAULT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">{editingItem ? "Save" : "Add Expense"}</button>
        {editingItem && (
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
