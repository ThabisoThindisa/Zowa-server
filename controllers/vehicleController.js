const { pool } = require("../config/db");

const GetAllHeavyVehicles = async (req, res) => {
    try {
        const Vehicle_Sql = "SELECT * FROM vehicles";
        const { rows: vehicles } = await pool.query(Vehicle_Sql);

        res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles
        });

    } catch (error) {
        console.error("Error retrieving heavy vehicles:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve vehicles"
        });
    }
};

const AddHeavyVehicleRequest = async (req, res) => {
    const userId = req.auth && req.auth.userId;
    const {
        projectName,
        projectLocation,
        requiredStartDate,
        requiredEndDate,
        notes,
        items
    } = req.body || {};
    const title = typeof projectName === "string" ? projectName.trim() : "";
    const location = typeof projectLocation === "string" ? projectLocation.trim() : "";
    const requestNotes = typeof notes === "string" ? notes.trim() : "";
    const isDate = (value) => {
        if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
        }
        const parsed = new Date(`${value}T00:00:00Z`);
        return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
    };

    if (
        !userId ||
        !title ||
        title.length > 200 ||
        !location ||
        location.length > 255 ||
        !isDate(requiredStartDate) ||
        !isDate(requiredEndDate) ||
        requiredEndDate < requiredStartDate ||
        !Array.isArray(items) ||
        items.length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Provide a project name, location, valid hire dates, and at least one vehicle."
        });
    }

    const normalizedItems = items.map((item) => ({
        VehicleID: Number(item && item.VehicleID),
        VehicleDescription: typeof (item && item.VehicleDescription) === "string"
            ? item.VehicleDescription.trim()
            : "",
        Quantity: Number(item && item.Quantity),
        RatePerDay: Number(item && item.RatePerDay),
        RentalDays: Number(item && item.RentalDays)
    }));

    if (normalizedItems.some((item) =>
        !Number.isInteger(item.VehicleID) || item.VehicleID <= 0 ||
        !Number.isInteger(item.Quantity) || item.Quantity <= 0 ||
        !Number.isFinite(item.RatePerDay) || item.RatePerDay < 0 ||
        !Number.isInteger(item.RentalDays) || item.RentalDays <= 0
    )) {
        return res.status(400).json({
            success: false,
            message: "Each vehicle must have a valid selection, quantity, daily rate, and hire duration."
        });
    }

    const vehicleIds = [...new Set(normalizedItems.map((item) => item.VehicleID))];
    let connection;
    let transactionStarted = false;

    try {
        connection = await pool.connect();
        await connection.query("BEGIN");
        transactionStarted = true;

        const { rows: vehicles } = await connection.query(
            `SELECT "VehicleID", "VehicleType", "AvailabilityStatus", "VehicleQuantity"
             FROM vehicles
             WHERE "VehicleID" = ANY($1::int[])`,
            [vehicleIds]
        );
        const vehiclesById = new Map(
            vehicles.map((vehicle) => [Number(vehicle.VehicleID), vehicle])
        );

        for (const item of normalizedItems) {
            const vehicle = vehiclesById.get(item.VehicleID);
            if (
                !vehicle ||
                vehicle.AvailabilityStatus !== "Available" ||
                item.Quantity > Number(vehicle.VehicleQuantity)
            ) {
                await connection.query("ROLLBACK");
                transactionStarted = false;
                return res.status(400).json({
                    success: false,
                    message: "A selected vehicle is unavailable or the requested quantity exceeds availability."
                });
            }
        }

        const vehicleRequestIds = [];
        for (const item of normalizedItems) {
            const vehicle = vehiclesById.get(item.VehicleID);
            const purpose = [
                `Project: ${title}`,
                `Hire duration: ${item.RentalDays} days`,
                requestNotes ? `Notes: ${requestNotes}` : ""
            ].filter(Boolean).join("\n");

            const result = await connection.query(
                "INSERT INTO heavyvehiclerequests "+
                    "(user_id, \"VehicleID\", \"ProjectID\", \"VehicleType\", \"MachineryDescription\", "+
                     "\"Quantity\", \"RatePerDay\", \"RequestPurpose\", \"WorkLocation\", "+
                     "\"RequiredStartDate\", \"RequiredEndDate\", \"RequestStatus\") "+
                 "VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) "+
                 "RETURNING \"VehicleRequestID\"",
                [
                    userId,
                    item.VehicleID,
                    null,
                    vehicle.VehicleType,
                    item.VehicleDescription || null,
                    item.Quantity,
                    item.RatePerDay,
                    purpose,
                    location,
                    requiredStartDate,
                    requiredEndDate,
                    "Pending"
                ]
            );
            vehicleRequestIds.push(result.rows[0].VehicleRequestID);
        }

        await connection.query("COMMIT");
        transactionStarted = false;

        return res.status(201).json({
            success: true,
            message: "Plant hire request submitted successfully.",
            VehicleRequestIDs: vehicleRequestIds
        });
    } catch (error) {
        if (connection && transactionStarted) {
            try {
                await connection.query("ROLLBACK");
            } catch (rollbackError) {
                console.error("Plant hire request rollback failed:", rollbackError);
            }
        }
        console.error("Plant hire request submission failed:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to save plant hire request."
        });
    } finally {
        if (connection) connection.release();
    }
};

module.exports = {
    GetAllHeavyVehicles,
    AddHeavyVehicleRequest
};