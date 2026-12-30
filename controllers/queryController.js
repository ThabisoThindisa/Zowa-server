const { pool } = require("../config/db");

const AddQuery = async (req, res) => {
    try {
        const body = req.body || {};
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const subject = typeof body.subject === "string" ? body.subject.trim() : "";
        const message = typeof body.message === "string" ? body.message.trim() : "";

        if (
            !name ||
            name.length > 100 ||
            !email ||
            email.length > 150 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            !subject ||
            subject.length > 200 ||
            !message ||
            message.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid name, email, subject, and message."
            });
        }

        const sql =
            "INSERT INTO queries " +
            "(user_name, user_email, query_subject, query_message) " +
            "VALUES ($1, $2, $3, $4) RETURNING query_id";

        const values = [
            name,
            email,
            subject,
            message
        ];

        const result = await pool.query(sql, values);

        return res.status(201).json({
            success: true,
            message: "Contact enquiry submitted successfully",
            contact_id: result.rows[0].query_id
        });
    } catch (error) {
        console.error("Contact enquiry submission failed:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to submit contact enquiry"
        });

    }
};

const RetriveQueries = async (req, res) => {
    try {
        const Q_Sql =
            "SELECT query_id, user_name, user_email, query_subject, " +
            "query_message, query_status, created_at " +
            "FROM queries ORDER BY created_at DESC, query_id DESC";
        const { rows: Queries } = await pool.query(Q_Sql);

        return res.status(200).json({
            success: true,
            count: Queries.length,
            data: Queries
        });

    } catch (error) {
        console.error("Error retrieving queries:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve Queries"
        });
    }
};

module.exports = {
    AddQuery,
    RetriveQueries
};