const { pool } = require("../config/db");

const AddServiceRequest = async (req, res) => {
    let connection;
    let transactionStarted = false;
    const userId = req.auth?.userId;
    const {
        ProjectID,
        RequestTitle,
        RequestDescription,
        RequestLocation,
        RequestDate,
        services
    } = req.body || {};

    const title = typeof RequestTitle === "string" ? RequestTitle.trim() : "";
    const description = typeof RequestDescription === "string" ? RequestDescription.trim() : "";
    const location = typeof RequestLocation === "string" ? RequestLocation.trim() : "";

    if (
        !userId ||
        !title ||
        title.length > 200 ||
        !description ||
        !location ||
        location.length > 255 ||
        !Array.isArray(services) ||
        services.length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid title, description, location, and at least one service."
        });
    }

    const serviceIds = services.map((service) => Number(service && service.service_id));
    if (
        serviceIds.some((id) => !Number.isInteger(id) || id <= 0) ||
        new Set(serviceIds).size !== serviceIds.length
    ) {
        return res.status(400).json({
            success: false,
            message: "Select a valid service for each row and remove duplicate services."
        });
    }

    try {
        connection = await pool.connect();
        await connection.query("BEGIN");
        transactionStarted = true;

        const { rows: activeServices } = await connection.query(
            "SELECT service_id FROM services WHERE service_status = 'Active' AND service_id = ANY($1::int[])",
            [serviceIds]
        );

        if (activeServices.length !== serviceIds.length) {
            await connection.query("ROLLBACK");
            transactionStarted = false;
            return res.status(400).json({
                success: false,
                message: "One or more selected services are unavailable."
            });
        }

        const requestIds = [];
        for (const serviceId of serviceIds) {
            const result = await connection.query(
                `INSERT INTO servicerequests
                    (user_id, service_id, "ProjectID", "RequestTitle", "RequestDescription",
                     "RequestLocation", "RequestDate", "RequestStatus")
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
                 RETURNING "RequestID"`,
                [
                    userId,
                    serviceId,
                    ProjectID || null,
                    title,
                    description,
                    location,
                    RequestDate || new Date(),
                    "Pending"
                ]
            );
            requestIds.push(result.rows[0].RequestID);
        }

        await connection.query("COMMIT");
        transactionStarted = false;

        return res.status(201).json({
            success: true,
            message: "Service request submitted successfully.",
            RequestID: requestIds[0],
            RequestIDs: requestIds
        });
    } catch (error) {
        if (connection && transactionStarted) {
            try {
                await connection.query("ROLLBACK");
            } catch (rollbackError) {
                console.error("Service request rollback failed:", rollbackError);
            }
        }
        console.error("Service request error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to submit service request."
        });
    } finally {
        if (connection) connection.release();
    }
};

const GetAllBOQ_byID = async (req, res) => {
    const { userId } = req.params;

  if (req.auth.userId !== userId) {
    return res.status(403).json({
      success: false,
      message: "You can only view your own profile."
    });
  }

  try {
    const { rows: requestRows } = await pool.query(
      `SELECT sr."RequestID", sr.service_id, sr."RequestTitle",
              sr."RequestDescription", sr."RequestLocation", sr."RequestDate",
              sr."RequestStatus", s.service_name, s.service_description,
              s.service_category
       FROM servicerequests AS sr
       LEFT JOIN services AS s ON s.service_id = sr.service_id
       WHERE sr.user_id = $1
       ORDER BY sr."RequestID" ASC`,
      [userId]
    );

    return res.status(200).json({
      success: true,
      data: requestRows
    });
  } catch (error) {
    console.error("Service request retrieval failed:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service requests."
    });
  }
};


module.exports = {
    AddServiceRequest,
    GetAllBOQ_byID
};