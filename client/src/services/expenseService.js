
import axios from "axios";

// Base URL of Express backend
const API_URL = "http://localhost:5000/api/expenses";

// GET: Fetch all expenses from PostgreSQL
export const getExpenses = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST: Add a new expense
export const addExpense = async (expense) => {
    const response = await axios.post(API_URL, expense);
    return response.data;
};

// DELETE: Remove an expense
export const deleteExpense = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
