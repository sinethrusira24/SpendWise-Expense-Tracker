
const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// GET: Retrieve all expenses from PostgreSQL
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM expenses ORDER BY created_at DESC"
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to retrieve expenses"
        });
    }
});

// POST: Add a new expense to PostgreSQL
router.post("/", async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        // Validate the received data
        if (
            !title?.trim() ||
            !category?.trim() ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Please provide valid expense details"
            });
        }

        // Insert the expense using a parameterized query
        const result = await pool.query(
            `INSERT INTO expenses (title, amount, category)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [title.trim(), amount, category.trim()]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to add expense"
        });
    }
});

// DELETE: Remove an expense from PostgreSQL
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Validate the expense ID
        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                message: "Invalid expense ID"
            });
        }

        // Delete the selected expense
        const result = await pool.query(
            "DELETE FROM expenses WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.json({
            message: "Expense deleted successfully"
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to delete expense"
        });
    }
});

module.exports = router;
