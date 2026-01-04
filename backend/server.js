const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/budgetDB");

const ExpenseSchema = new mongoose.Schema({
  amount: Number,
  description: String,
  date: { type: Date, default: Date.now },
});

const Expense = mongoose.model("Expense", ExpenseSchema);

app.get("/api/expenses", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

app.post("/api/expenses", async (req, res) => {
  const newExpense = new Expense({
    amount: req.body.amount,
    description: req.body.description,
  });
  await newExpense.save();
  res.json(newExpense);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
