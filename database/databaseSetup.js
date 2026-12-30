const { pool } = require("../config/db");
const fs = require("fs");
const path = require("path");

const initializeDatabase = async () => {
    try {
        const sqlPath = path.join(__dirname, "zowa_civilworks.sql");

        if (!fs.existsSync(sqlPath)) {
            throw new Error("PostgreSQL schema file was not found.");
        }

        const sql = fs.readFileSync(sqlPath, "utf8");

        await pool.query(sql);
        console.log("PostgreSQL schema initialized successfully.");
    } catch (error) {
        console.error("Database initialization error:", error.message);
        throw error;
    }
};

module.exports = initializeDatabase;