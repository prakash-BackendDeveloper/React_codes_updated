const Campaign = require('../models/Campaign');
const Lead = require('../models/Lead');

/**
 * Analytics Service
 *
 * Uses MongoDB aggregation pipelines to calculate dashboard metrics
 * directly inside the database — without loading all documents into Node.js.
 */

// Calculate campaign metrics using aggregation
const getCampaignMetrics = async () => {
  // $group with $sum and $cond counts each status category in a single query
  const result = await Campaign.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        active: {
          $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] },
        },
        paused: {
          $sum: { $cond: [{ $eq: ['$status', 'Paused'] }, 1, 0] },
        },
        completed: {
          $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] },
        },
        totalBudget: { $sum: '$budget' },
      },
    },
    {
      $project: {
        _id: 0,
        total: 1,
        active: 1,
        paused: 1,
        completed: 1,
        totalBudget: 1,
      },
    },
  ]);

  // If no campaigns exist the aggregation returns an empty array
  if (result.length === 0) {
    return { total: 0, active: 0, paused: 0, completed: 0, totalBudget: 0 };
  }

  return result[0];
};

// Calculate lead metrics using aggregation
const getLeadMetrics = async () => {
  // Count each status in one pipeline pass
  const result = await Lead.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        new: {
          $sum: { $cond: [{ $eq: ['$status', 'New'] }, 1, 0] },
        },
        contacted: {
          $sum: { $cond: [{ $eq: ['$status', 'Contacted'] }, 1, 0] },
        },
        qualified: {
          $sum: { $cond: [{ $eq: ['$status', 'Qualified'] }, 1, 0] },
        },
        converted: {
          $sum: { $cond: [{ $eq: ['$status', 'Converted'] }, 1, 0] },
        },
        lost: {
          $sum: { $cond: [{ $eq: ['$status', 'Lost'] }, 1, 0] },
        },
      },
    },
    {
      $project: {
        _id: 0,
        total: 1,
        new: 1,
        contacted: 1,
        qualified: 1,
        converted: 1,
        lost: 1,
      },
    },
  ]);

  // No leads yet — return safe zeroes
  if (result.length === 0) {
    return {
      total: 0,
      new: 0,
      contacted: 0,
      qualified: 0,
      converted: 0,
      lost: 0,
      conversionRate: 0,
    };
  }

  const metrics = result[0];

  // Conversion Rate = Converted / Total * 100
  // Guard against division by zero when there are no leads
  const conversionRate =
    metrics.total > 0
      ? parseFloat(((metrics.converted / metrics.total) * 100).toFixed(1))
      : 0;

  return { ...metrics, conversionRate };
};

// Combined dashboard analytics
const getDashboardAnalytics = async () => {
  // Run both aggregations in parallel for efficiency
  const [campaigns, leads] = await Promise.all([
    getCampaignMetrics(),
    getLeadMetrics(),
  ]);

  return { campaigns, leads };
};

module.exports = { getDashboardAnalytics };