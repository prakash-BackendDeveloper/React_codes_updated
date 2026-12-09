const mongoose = require('mongoose');
const Campaign = require('../models/Campaign');
const Client = require('../models/Client');

const ALLOWED_PLATFORMS = ['Google Ads', 'Facebook', 'Instagram', 'Other'];
const ALLOWED_STATUSES = ['Active', 'Paused', 'Completed'];

/**
 * Service handling business logic, data validations, and database queries for Campaigns
 */

// Create a new campaign
const createCampaign = async (campaignData) => {
  const { clientId, campaignName, platform, budget, startDate, endDate, status } = campaignData;

  // 1. Check required fields
  if (!clientId || !campaignName || !platform || budget === undefined || !startDate || !endDate) {
    const error = new Error('Please provide all required fields: clientId, campaignName, platform, budget, startDate, endDate');
    error.statusCode = 400;
    throw error;
  }

  // 2. Validate MongoDB ObjectId format for clientId
  if (!mongoose.Types.ObjectId.isValid(clientId)) {
    const error = new Error('Invalid clientId format');
    error.statusCode = 400;
    throw error;
  }

  // 3. Verify referenced Client exists
  const clientExists = await Client.findById(clientId);
  if (!clientExists) {
    const error = new Error('Client not found with the provided clientId');
    error.statusCode = 404;
    throw error;
  }

  // 4. Validate platform enum
  if (!ALLOWED_PLATFORMS.includes(platform)) {
    const error = new Error(`Invalid platform. Allowed values: ${ALLOWED_PLATFORMS.join(', ')}`);
    error.statusCode = 400;
    throw error;
  }

  // 5. Validate status enum if provided
  let finalStatus = 'Active';
  if (status) {
    if (!ALLOWED_STATUSES.includes(status)) {
      const error = new Error(`Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }
    finalStatus = status;
  }

  // 6. Validate budget (non-negative)
  if (isNaN(Number(budget)) || Number(budget) < 0) {
    const error = new Error('Budget must be a non-negative number');
    error.statusCode = 400;
    throw error;
  }

  // 7. Validate dates
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    const error = new Error('Invalid startDate or endDate format');
    error.statusCode = 400;
    throw error;
  }

  if (end < start) {
    const error = new Error('End date cannot be before start date');
    error.statusCode = 400;
    throw error;
  }

  // 8. Create Campaign in MongoDB
  const campaign = await Campaign.create({
    clientId,
    campaignName: campaignName.trim(),
    platform,
    budget: Number(budget),
    startDate: start,
    endDate: end,
    status: finalStatus,
  });

  return await campaign.populate('clientId', 'companyName contactPerson email phone');
};

// Retrieve all campaigns
const getAllCampaigns = async () => {
  return await Campaign.find()
    .populate('clientId', 'companyName contactPerson email phone')
    .sort({ createdAt: -1 });
};

// Retrieve campaign by ID
const getCampaignById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid campaign ID format');
    error.statusCode = 400;
    throw error;
  }

  const campaign = await Campaign.findById(id).populate('clientId', 'companyName contactPerson email phone');
  if (!campaign) {
    const error = new Error('Campaign not found');
    error.statusCode = 404;
    throw error;
  }

  return campaign;
};

// Update campaign
const updateCampaign = async (id, updateData) => {
  const { clientId, campaignName, platform, budget, startDate, endDate, status } = updateData;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid campaign ID format');
    error.statusCode = 400;
    throw error;
  }

  const campaign = await Campaign.findById(id);
  if (!campaign) {
    const error = new Error('Campaign not found');
    error.statusCode = 404;
    throw error;
  }

  // Validate clientId if updating client
  if (clientId) {
    if (!mongoose.Types.ObjectId.isValid(clientId)) {
      const error = new Error('Invalid clientId format');
      error.statusCode = 400;
      throw error;
    }
    const clientExists = await Client.findById(clientId);
    if (!clientExists) {
      const error = new Error('Client not found with the provided clientId');
      error.statusCode = 404;
      throw error;
    }
    campaign.clientId = clientId;
  }

  // Validate platform if updated
  if (platform) {
    if (!ALLOWED_PLATFORMS.includes(platform)) {
      const error = new Error(`Invalid platform. Allowed values: ${ALLOWED_PLATFORMS.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }
    campaign.platform = platform;
  }

  // Validate status if updated
  if (status) {
    if (!ALLOWED_STATUSES.includes(status)) {
      const error = new Error(`Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }
    campaign.status = status;
  }

  // Validate budget if updated
  if (budget !== undefined) {
    if (isNaN(Number(budget)) || Number(budget) < 0) {
      const error = new Error('Budget must be a non-negative number');
      error.statusCode = 400;
      throw error;
    }
    campaign.budget = Number(budget);
  }

  // Validate dates if updated
  const finalStart = startDate ? new Date(startDate) : campaign.startDate;
  const finalEnd = endDate ? new Date(endDate) : campaign.endDate;

  if (isNaN(finalStart.getTime()) || isNaN(finalEnd.getTime())) {
    const error = new Error('Invalid startDate or endDate format');
    error.statusCode = 400;
    throw error;
  }

  if (finalEnd < finalStart) {
    const error = new Error('End date cannot be before start date');
    error.statusCode = 400;
    throw error;
  }

  if (startDate) campaign.startDate = finalStart;
  if (endDate) campaign.endDate = finalEnd;
  if (campaignName) campaign.campaignName = campaignName.trim();

  const updatedCampaign = await campaign.save();
  return await updatedCampaign.populate('clientId', 'companyName contactPerson email phone');
};

// Delete campaign
const deleteCampaign = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid campaign ID format');
    error.statusCode = 400;
    throw error;
  }

  const campaign = await Campaign.findByIdAndDelete(id);
  if (!campaign) {
    const error = new Error('Campaign not found');
    error.statusCode = 404;
    throw error;
  }

  return true;
};

module.exports = {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
};
