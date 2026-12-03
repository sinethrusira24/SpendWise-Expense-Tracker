
require("dotenv").config(); // Load environment variables

const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const expenseRoutes = require("./routes/expenseRoutes"); // Import expense routes

const app = express();

// Middleware
app.use(cors()); // Allow frontend requests
app.use(express.json()); // Read JSON request data

// Register expense API routes
app.use("/api/expenses", expenseRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("SpendWise Backend is Running!");
});

// Test PostgreSQL connection
app.get("/api/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            message: "PostgreSQL connected successfully!",
            databaseTime: result.rows[0].now
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
