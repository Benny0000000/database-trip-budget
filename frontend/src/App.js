import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [initialBudget, setInitialBudget] = useState(0);
  const [currentBalance, setCurrentBalance] = useState(0);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    const response = await axios.get("http://127.0.0.1:5000/api/expenses");
    setExpenses(response.data);
  };

  const handleCalculateBudget = () => {
    const budget = Number(document.getElementById("budget").value);
    const flight = Number(document.getElementById("flight").value);
    const hotel = Number(document.getElementById("hotel").value);
    const dinner = Number(document.getElementById("dinner").value);

    const totalInitial = budget;
    const balance = budget - (flight + hotel + dinner);

    setInitialBudget(totalInitial);
    setCurrentBalance(balance);
  };

  const addExpense = async () => {
    const expenseValue = Number(amount);
    if (expenseValue <= 0) return;

    if (expenseValue > initialBudget * 0.2) {
      alert("Major Expense!");
    }

    const res = await axios.post("http://localhost:5000/api/expenses", {
      amount: expenseValue,
    });

    setExpenses([...expenses, res.data]);
    setCurrentBalance((prev) => prev - expenseValue);
    setAmount("");
  };

  const highestExpense =
    expenses.length > 0 ? Math.max(...expenses.map((e) => e.amount)) : 0;

  const averageExpense =
    expenses.length > 0
      ? (
          expenses.reduce((acc, curr) => acc + curr.amount, 0) / expenses.length
        ).toFixed(2)
      : 0;

  return (
    <div className="container">
      <div className="sprint-container">
        <h2>Set Trip Budget</h2>
        <input type="number" id="budget" placeholder="Starting Budget" />
        <input type="number" id="flight" placeholder="Flight Cost" />
        <input type="number" id="hotel" placeholder="Hotel Cost" />
        <input type="number" id="dinner" placeholder="Dinner Cost" />
        <button onClick={handleCalculateBudget}>Calculate</button>
      </div>

      <div className="sprint-container">
        <h2>Add New Expense</h2>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Expense Amount..."
        />
        <button onClick={addExpense}>Add</button>
      </div>

      <h1 style={{ color: currentBalance < 0 ? "red" : "black" }}>
        Balance: {currentBalance} TZS
      </h1>

      <div className="sprint-container summary-box">
        <h2>Data Summary</h2>
        <p>
          Highest Expense: <span>{highestExpense}</span> TZS
        </p>
        <p>
          Average Spending: <span>{averageExpense}</span> TZS
        </p>

        <h3>Expense List:</h3>
        <ul>
          {expenses.map((exp, index) => (
            <li key={index}>Expense: {exp.amount} TZS</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
