const express = require("express");
const router = express.Router();

const db = require("../db/connection");

router.get("/", async(req,res) => {
    try {
        const [rows] = await db.query("SELECT 1");
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = router;