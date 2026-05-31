const Event = require("../models/Event");

const getAlertSummary = async (req, res) => {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const events = await Event.find({
      createdAt: { $gte: since },
    }).sort({ createdAt: -1 });

    const totalAlerts = events.length;
    const highRiskCount = events.filter((e) => e.risk === "HIGH").length;
    const mediumRiskCount = events.filter((e) => e.risk === "MEDIUM").length;
    const lowRiskCount = events.filter((e) => e.risk === "LOW").length;

    const zoneCounts = {};
    for (const event of events) {
      zoneCounts[event.zone] = (zoneCounts[event.zone] || 0) + 1;
    }

    const mostActiveZone =
      Object.entries(zoneCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

    const latestAlert = events[0] || null;

    const summaryText = latestAlert
      ? `In the last 24 hours, ${totalAlerts} alerts were detected. Zone ${mostActiveZone} was the most active area. ${highRiskCount} high-risk alerts were recorded.`
      : "No alerts were detected in the last 24 hours.";

    res.status(200).json({
      success: true,
      data: {
        totalAlerts,
        highRiskCount,
        mediumRiskCount,
        lowRiskCount,
        mostActiveZone,
        latestAlert,
        summaryText,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAlertSummary,
};