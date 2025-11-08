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
import "./Reports.css";

const COLORS = ["#FF6EA1", "#3EA1FF", "#82CA9D", "#FFBB28", "#FF8042", "#AA6EFF", "#00C49F"];

const Reports = ({ expenses = [] }) => {
  // group by category for PieChart
  const categoryData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  // group by month for BarChart
  const monthData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      const month = new Date(e.date).toLocaleString("default", { month: "short" });
      map[month] = (map[month] || 0) + Number(e.amount);
    });
    return Object.entries(map).map(([month, amount]) => ({ month, amount }));
  }, [expenses]);

  return (
    <div className="reports-page">
      <h2>Expense Reports</h2>

      <div className="charts-grid">
        {/* Category Summary */}
        <div className="chart-card">
          <h3>Category Summary</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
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
            <p className="no-data">No data available</p>
          )}
        </div>

        {/* Monthly Summary */}
        <div className="chart-card">
          <h3>Monthly Summary</h3>
          {monthData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="month" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Legend />
                <Bar dataKey="amount" fill="#3EA1FF" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
