const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const initializeDatabase = async () => {
    let connection;

    try {
        const databaseName = process.env.DB_NAME || "zowa_civilworks";
        if (!/^[A-Za-z0-9_$]+$/.test(databaseName)) {
            throw new Error("DB_NAME must contain only letters, numbers, underscores, or dollar signs.");
        }

        console.log("Initializing ZOWA database...");

        // Connect to MySQL server without selecting a database
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || "localhost",
            port: Number(process.env.DB_PORT || 3306),
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASSWORD || "",
            multipleStatements: true
        });

        // Create database if it does not exist
        await connection.query(`
            CREATE DATABASE IF NOT EXISTS \`${databaseName}\`
            CHARACTER SET utf8mb4
            COLLATE utf8mb4_unicode_ci
        `);

        // Select database
        await connection.changeUser({
            database: databaseName
        });

        // Check existing tables
        const [tables] = await connection.query(`
            SHOW TABLES
        `);

        if (tables.length > 0) {
            console.log("Database already contains tables.");
            console.log("Skipping initial database import.");
            return;
        }

        const sqlPath = path.join(__dirname, "zowa_civilworks.sql");

        if (!fs.existsSync(sqlPath)) {
            throw new Error("Database SQL file was not found.");
        }

        const sql = fs.readFileSync(sqlPath, "utf8");

        console.log("Importing ZOWA database tables...");

        // Execute original database export
        await connection.query(sql);

        console.log("-----------------------------------");
        console.log("ZOWA DATABASE CREATED SUCCESSFULLY");
        console.log("-----------------------------------");

        // Confirm created tables
        const [createdTables] = await connection.query(`
            SHOW TABLES
        `);

        console.log("Created tables:");

        createdTables.forEach((table) => {
            console.log(
                Object.values(table)[0]
            );
        });

    } catch (error) {
        console.error("Database initialization error:", error.message);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
};

module.exports = initializeDatabase;