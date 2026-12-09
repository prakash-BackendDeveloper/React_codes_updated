const analyticsService = require('../services/analyticsService');

// GET /api/analytics/dashboard
const getDashboard = async (req, res) => {
  try {
    const data = await analyticsService.getDashboardAnalytics();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboard };