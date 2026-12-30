
const { pool } = require("../config/db");


//-----------Get all the services---------------
const getServices = async (req, res) => {

    const Service_sql ="SELECT * FROM Services";
    try {
        const { rows } = await pool.query(Service_sql);

        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve services",
            error: error.message
        });
    }
};

//------------Get each service cartegory-----------
const getServicesCart = async (req, res) => {

    const Service_sql = 
        "SELECT \"Category\", COUNT(*) AS project_count "+
        "FROM projects GROUP BY \"Category\"";
    try {
        const { rows } = await pool.query(Service_sql);

        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve services",
            error: error.message
        });
    }
};

const DeleteServiceRequest = async (req, res) => {
    try {
        const { requestId } = req.params;

        if (!/^\d+$/.test(requestId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid service request ID"
            });
        }

        const result = await pool.query(
            "DELETE FROM servicerequests WHERE \"RequestID\" = $1 AND user_id = $2",
            [requestId, req.auth.userId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        res.json({
            success: true,
            message: "Request deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getServices, DeleteServiceRequest, getServicesCart };
