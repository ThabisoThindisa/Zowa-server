
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { connectDB } = require("./config/db");
const initializeDatabase = require("./database/databaseSetup");
const { initializeAuthTable } = require("./controllers/authController");
const path = require("path");

const app = express();
const routes = require("./routes/Routes");

// Middleware
app.use(cors());
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Zowa CivilWorks API is running!"
    });
});

app.use("/api", routes);
app.use(
    "/images",
    express.static(path.join(__dirname, "images/Plant hire"))
);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET, "utf8") < 32) {
            throw new Error("JWT_SECRET must be configured with at least 32 characters.");
        }
        await initializeDatabase();
        await connectDB();
        await initializeAuthTable();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
