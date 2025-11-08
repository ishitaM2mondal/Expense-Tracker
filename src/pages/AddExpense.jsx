import React, { useState } from "react";
import "./AddExpense.css";

const AddExpense = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.category || !form.date) {
      alert("Please fill in all fields.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: form.title,
      amount: parseFloat(form.amount),
      category: form.category,
      date: form.date,
    };

    onAdd(newExpense);
    setForm({ title: "", amount: "", category: "", date: "" });
  };

  return (
    <div className="addexpense-container">
      <div className="form-card">
        <h2>Add New Expense</h2>
        <p className="subtitle">Track your spending efficiently ✨</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Grocery Shopping"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              placeholder="e.g. 500"
              value={form.amount}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Health">Health</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddExpense;
