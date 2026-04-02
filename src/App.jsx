import { useState } from "react";
function App() {
  const transactions = [
  { id: 1, type: "income", amount: 50000, category: "Salary", date: "2026-04-01" },
  { id: 2, type: "income", amount: 20000, category: "Freelance", date: "2026-04-02" },
  { id: 3, type: "expense", amount: 15000, category: "Food", date: "2026-04-03" },
  { id: 4, type: "expense", amount: 5000, category: "Travel", date: "2026-04-04" },
];
const [filter, setFilter] = useState("all");
const [search, setSearch] = useState("");
const [role, setRole] = useState("viewer");
const income = transactions
  .filter((t) => t.type === "income")
  .reduce((acc, curr) => acc + curr.amount, 0);

const expenses = transactions
  .filter((t) => t.type === "expense")
  .reduce((acc, curr) => acc + curr.amount, 0);

const balance = income - expenses;
const filteredTransactions = transactions
  .filter((t) =>
    filter === "all" ? true : t.type === filter
  )
  .filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );
  const categoryTotals = {};

transactions.forEach((t) => {
  if (t.type === "expense") {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  }
});

let highestCategory = "";
let highestAmount = 0;

for (let category in categoryTotals) {
  if (categoryTotals[category] > highestAmount) {
    highestAmount = categoryTotals[category];
    highestCategory = category;
  }
}
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Finance Dashboard</h1>
      <select 
        value={role} 
        onChange={(e) => setRole(e.target.value)}
        style={{ marginTop: "10px", padding: "5px" }}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        <div style={{
          backgroundColor: "#e3f2fd",
          padding: "20px",
          borderRadius: "10px",
          width: "200px"
        }}>
          <h3>Total Balance</h3>
          <p style={{ fontSize: "20px", fontWeight: "bold" }}>₹{balance.toLocaleString()}</p>
        </div>

        <div style={{
          backgroundColor: "#e8f5e9",
          padding: "20px",
          borderRadius: "10px",
          width: "200px"
        }}>
          <h3>Income</h3>
          <p style={{ fontSize: "20px", fontWeight: "bold" }}>₹{income.toLocaleString()}</p>
        </div>

        <div style={{
          backgroundColor: "#ffebee",
          padding: "20px",
          borderRadius: "10px",
          width: "200px"
        }}>
          <h3>Expenses</h3>
          <p style={{ fontSize: "20px", fontWeight: "bold" }}>₹{expenses.toLocaleString()}</p>
        </div>

      </div>
      <h2 style={{ marginTop: "40px" }}>Transactions</h2>
      <input
        type="text"
        placeholder="Search by category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginTop: "20px", padding: "5px", marginRight: "10px" }}
      />
      <select 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginTop: "20px", padding: "5px" }}
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

    <table border="1" cellPadding="10" style={{ marginTop: "10px" }}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
        </tr>
      </thead>

      <tbody>
        {filteredTransactions.map((t) => (
          <tr key={t.id}>
            <td>{t.date}</td>
            <td>{t.category}</td>
            <td>{t.type}</td>
            <td>₹{t.amount.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {role === "admin" && (
      <button style={{ marginTop: "20px", padding: "10px" }}>
        Add Transaction
      </button>
    )}
    <h2 style={{ marginTop: "40px" }}>Insights</h2>
    <div style={{
      backgroundColor: "#f5f5f5",
      padding: "20px",
      borderRadius: "10px",
      marginTop: "10px"
    }}>
  <p><strong>Highest Spending Category:</strong> {highestCategory}</p>
  <p><strong>Total Spent:</strong> ₹{highestAmount.toLocaleString()}</p>
  <p>
    <strong>Insight:</strong> You are spending most on {highestCategory}.
  </p>
</div>
    </div>
  );
}

export default App;
