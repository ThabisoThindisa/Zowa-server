
const { pool } = require("../config/db");

const GetAllProjects = async (req, res) => {
    try {
        const { rows: projects } = await pool.query(
            "SELECT p.*, pi.\"ImageID\", pi.\"ImageName\", pi.\"ImageURL\","+
            " pi.\"ImageDescription\", pi.\"UploadedAt\" FROM projects"+
            " p LEFT JOIN projectimages pi ON p.\"ProjectID\" ="+
            " pi.\"ProjectID\" ORDER BY p.\"ProjectID\" DESC;"
        );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {
        console.error("Error retrieving projects:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve projects"
        });
    }
};


module.exports = {
    GetAllProjects
};
