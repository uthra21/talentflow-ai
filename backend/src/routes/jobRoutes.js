const express = require("express");
const router = express.Router();
const verifyToken = require(
    "../middleware/authMiddleware"
);

const allowHR = require(
    "../middleware/hrMiddleware"
);

const {
    createJob,
    getAllJobs
} = require("../controllers/jobController");

router.post(
    "/",
    verifyToken,
    allowHR,
    createJob
);

router.get("/",getAllJobs);
module.exports = router;

