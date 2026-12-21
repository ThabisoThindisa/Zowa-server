const { pool } = require("../config/db");

const AddQuery = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const sql =
            "INSERT INTO queries " +
            "(user_name, user_email, query_subject, query_message) " +
            "VALUES (?, ?, ?, ?)";

        const values = [
            name,
            email,
            subject,
            message
        ];

        const [result] = await pool.query(sql, values);

        res.status(201).json({
            success: true,
            message: "Contact enquiry submitted successfully",
            contact_id: result.insertId
        });
    } catch (error) {
        console.error("Contact enquiry submission failed:", error);
        res.status(500).json({
            success: false,
            message: "Failed to submit contact enquiry"
        });

    }
};

module.exports = {
    AddQuery
};