import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";
import "./Home.css";

const COLORS = ["#FF6EA1", "#3EA1FF", "#82CA9D", "#FFBB28", "#FF8042", "#AA6EFF", "#00C49F"];

const Home = ({ expenses = [] }) => {
  // Total Spent
  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [expenses]
  );

  // Group by Category (Pie)
  const categoryData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  // Group by Month (Bar)
  const monthData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      const month = new Date(e.date).toLocaleString("default", { month: "short" });
      map[month] = (map[month] || 0) + Number(e.amount);
    });
    return Object.entries(map).map(([month, amount]) => ({ month, amount }));
  }, [expenses]);

  return (
    <div className="home-page">
      <h1 className="home-title">Welcome to Expense Tracker</h1>
      <p className="tagline">Smart insights into your spending habits 💡</p>

      <div className="summary-card">
        <h2>Total Spent</h2>
        <h1>₹ {totalSpent.toLocaleString()}</h1>
      </div>

      <div className="overview-section">
        <div className="chart-card small">
          <h3>Category Overview</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ name, percent }) =>
                    `${name} (${(percent * 100).toFixed(1)}%)`
                  }
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No category data available</p>
          )}
        </div>

        <div className="chart-card small">
          <h3>Monthly Overview</h3>
          {monthData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="month" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Legend />
                <Bar dataKey="amount" fill="#3EA1FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No monthly data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
