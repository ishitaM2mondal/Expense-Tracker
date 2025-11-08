import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";
import Reports from "./pages/Reports";

import "./App.css";

const LS_KEY = "expenses_v1";

export default function App() {
  // restore persisted expenses (localStorage)
  const [expenses, setExpenses] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(expenses));
    } catch {}
  }, [expenses]);

  // add a new expense (for components expecting onAdd)
  const addExpense = (item) => {
    // normalize id and amount
    const normalized = { ...item, id: item.id ? item.id : Date.now().toString(), amount: Number(item.amount) };
    setExpenses((p) => [normalized, ...p]);
  };

  // update by id (for components expecting onUpdate or onSave when editing)
  const updateExpense = (id, updated) => {
    setExpenses((p) => p.map((it) => (it.id === id ? { ...it, ...updated, amount: Number(updated.amount ?? it.amount) } : it)));
  };

  // delete (for Reports or list components)
  const deleteExpense = (id) => {
    setExpenses((p) => p.filter((it) => it.id !== id));
  };

  // convenience handler names - pass both onAdd and onSave/onUpdate to be compatible
  return (
    <Router>
      <Navbar />
      <main className="main-area">
        <Routes>
          <Route path="/" element={<Home expenses={expenses} onDelete={deleteExpense} />} />

          {/* Pass multiple prop names so whichever AddExpense you use will get handlers:
              - some AddExpense implementations expect `onAdd`
              - others (original) expect onSave/onUpdate/expenses */}
          <Route
            path="/add"
            element={
              <AddExpense
                onAdd={addExpense}
                onSave={(item) => {
                  // if item.id exists, treat as update else add
                  if (item.id && expenses.some((e) => e.id === item.id)) updateExpense(item.id, item);
                  else addExpense(item);
                }}
                onUpdate={(id, updated) => updateExpense(id, updated)}
                expenses={expenses}
                onDelete={deleteExpense}
              />
            }
          />

          <Route path="/reports" element={<Reports expenses={expenses} onDelete={deleteExpense} />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
