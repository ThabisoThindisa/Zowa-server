
const { pool } = require("../config/db");

const getServices = async (req, res) => {

    const Service_sql ="SELECT * FROM Services";
    try {
        const [rows] = await pool.query(Service_sql);

        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve services",
            error: error.message
        });
    }
};

const DeleteServiceRequest = async (req, res) => {
    const requestId = Number(req.params.requestId);
    const userId = req.auth.userId;

    if (!Number.isInteger(requestId) || requestId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid service request ID."
        });
    }

    try {
        const [result] = await pool.query(
            "DELETE FROM servicerequests WHERE RequestID = ? AND user_id = ?",
            [requestId, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Service request not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Service request deleted successfully."
        });

    } catch (error) {
        console.error("Service request deletion failed:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete service request."
        });
    }
};

module.exports = { getServices,DeleteServiceRequest };
