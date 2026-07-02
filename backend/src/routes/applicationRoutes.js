const express = require("express");

const router = express.Router();

const verifyToken = require(
  "../middleware/authMiddleware"
);

const upload = require(
  "../middleware/uploadMiddleware"
);

const {
  applyToJob
} = require(
  "../controllers/applicationController"
);

router.post(
  "/:jobId",
  verifyToken,
  upload.single("resume"),
  applyToJob
);

module.exports = router;