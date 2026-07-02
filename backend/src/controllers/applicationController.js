const db = require("../db/connection");

const applyToJob = async (req, res) => {

  try {

    const jobId = req.params.jobId;

    const candidateId = req.user.id;

    const resumePath = req.file.path;

    await db.query(
      `
      INSERT INTO applications
      (
        candidate_id,
        job_id,
        resume_path
      )
      VALUES (?,?,?)
      `,
      [
        candidateId,
        jobId,
        resumePath
      ]
    );

    res.status(201).json({
      message: "Application submitted"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  applyToJob
};