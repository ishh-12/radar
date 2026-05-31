const express = require("express");
const { getAlertSummary } = require("../controllers/analyticsController");

const router = express.Router();

router.get("/summary", getAlertSummary);

module.exports = router;