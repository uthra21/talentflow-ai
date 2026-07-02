const db = require("../db/connection");
const createJob = async(req,res) => {
    try {
        const {
            title,
            description,
            required_skills
        } = req.body;

        await db.query(
            `
            INSERT INTO jobs
            (
                title,
                description,
                required_skills,
                created_by
            )
            VALUES (?,?,?,?)
            `,
            [
                title,
                description,
                required_skills,
                req.user.id
            ]
        );
        res.status(201).json({ message: "Job created successfully" });
    } catch (error) {
        console.error("Error creating job:", error);
        res.status(500).json({error: error.message});
    }
};

const getAllJobs = async(req,res) => {
    try {
        const [jobs] = await db.query(
            "SELECT * FROM jobs ORDER BY created_at DESC"
        );
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    createJob,
    getAllJobs
};