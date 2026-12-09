const mongoose = require('mongoose');
const Lead = require('../models/Lead');
const Campaign = require('../models/Campaign');
const Client = require('../models/Client');
const User = require('../models/User');

// Allowed status lifecycle values
const ALLOWED_STATUSES = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'];

// Valid lifecycle transitions map
const VALID_TRANSITIONS = {
  New: ['Contacted', 'Lost'],
  Contacted: ['Qualified', 'Lost'],
  Qualified: ['Converted', 'Lost'],
  Converted: [], // Terminal won state
  Lost: ['New', 'Contacted'], // Allow reopening if required
};

/**
 * Service handling business logic, lifecycle transitions, and database operations for Leads
 */

// Create a new lead
const createLead = async (leadData) => {
  const { campaignId, clientId, assignedTo, leadName, email, phone, status } = leadData;

  // 1. Validate required fields
  if (!campaignId || !leadName || !phone) {
    const error = new Error('Please provide all required fields: campaignId, leadName, phone');
    error.statusCode = 400;
    throw error;
  }

  if (!leadName.trim()) {
    const error = new Error('Lead name cannot be empty');
    error.statusCode = 400;
    throw error;
  }

  if (!phone.trim()) {
    const error = new Error('Phone number cannot be empty');
    error.statusCode = 400;
    throw error;
  }

  // 2. Validate campaignId format
  if (!mongoose.Types.ObjectId.isValid(campaignId)) {
    const error = new Error('Invalid campaignId format');
    error.statusCode = 400;
    throw error;
  }

  // 3. Verify referenced Campaign exists
  const campaign = await Campaign.findById(campaignId);
  if (!campaign) {
    const error = new Error('Campaign not found with the provided campaignId');
    error.statusCode = 404;
    throw error;
  }

  // 4. Derive or verify clientId
  let finalClientId = campaign.clientId;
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
    finalClientId = clientId;
  }

  // 5. Validate assignedTo if provided
  let finalAssignedTo = null;
  if (assignedTo) {
    if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
      const error = new Error('Invalid assignedTo user ID format');
      error.statusCode = 400;
      throw error;
    }
    const userExists = await User.findById(assignedTo);
    if (!userExists) {
      const error = new Error('User not found with the provided assignedTo ID');
      error.statusCode = 404;
      throw error;
    }
    finalAssignedTo = assignedTo;
  }

  // 6. Validate status if provided
  let finalStatus = 'New';
  if (status) {
    if (!ALLOWED_STATUSES.includes(status)) {
      const error = new Error(`Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }
    finalStatus = status;
  }

  // 7. Create Lead record in MongoDB
  const lead = await Lead.create({
    campaignId,
    clientId: finalClientId,
    assignedTo: finalAssignedTo,
    leadName: leadName.trim(),
    email: email ? email.trim() : '',
    phone: phone.trim(),
    status: finalStatus,
  });

  return await Lead.findById(lead._id)
    .populate('campaignId', 'campaignName platform')
    .populate('clientId', 'companyName contactPerson')
    .populate('assignedTo', 'name email role');
};

// Retrieve all leads
const getAllLeads = async () => {
  return await Lead.find()
    .populate('campaignId', 'campaignName platform')
    .populate('clientId', 'companyName contactPerson')
    .populate('assignedTo', 'name email role')
    .sort({ createdAt: -1 });
};

// Retrieve single lead by ID
const getLeadById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid lead ID format');
    error.statusCode = 400;
    throw error;
  }

  const lead = await Lead.findById(id)
    .populate('campaignId', 'campaignName platform budget startDate endDate')
    .populate('clientId', 'companyName contactPerson email phone')
    .populate('assignedTo', 'name email role');

  if (!lead) {
    const error = new Error('Lead not found');
    error.statusCode = 404;
    throw error;
  }

  return lead;
};

// Update lead lifecycle status
const updateLeadStatus = async (id, status) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid lead ID format');
    error.statusCode = 400;
    throw error;
  }

  if (!status || !ALLOWED_STATUSES.includes(status)) {
    const error = new Error(`Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}`);
    error.statusCode = 400;
    throw error;
  }

  const lead = await Lead.findById(id);
  if (!lead) {
    const error = new Error('Lead not found');
    error.statusCode = 404;
    throw error;
  }

  // Validate lifecycle transition state machine
  if (lead.status !== status) {
    const allowedNext = VALID_TRANSITIONS[lead.status] || [];
    if (!allowedNext.includes(status)) {
      const error = new Error(
        `Invalid transition from "${lead.status}" to "${status}". Allowed next step(s): ${
          allowedNext.length > 0 ? allowedNext.join(', ') : 'None (Terminal won state)'
        }`
      );
      error.statusCode = 400;
      throw error;
    }
  }

  lead.status = status;
  const updatedLead = await lead.save();

  return await Lead.findById(updatedLead._id)
    .populate('campaignId', 'campaignName platform')
    .populate('clientId', 'companyName')
    .populate('assignedTo', 'name email role');
};

// Assign lead to a user
const assignLead = async (id, assignedTo) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid lead ID format');
    error.statusCode = 400;
    throw error;
  }

  let finalAssignedTo = null;
  if (assignedTo) {
    if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
      const error = new Error('Invalid assignedTo user ID format');
      error.statusCode = 400;
      throw error;
    }
    const userExists = await User.findById(assignedTo);
    if (!userExists) {
      const error = new Error('User not found with the provided assignedTo ID');
      error.statusCode = 404;
      throw error;
    }
    finalAssignedTo = assignedTo;
  }

  const lead = await Lead.findById(id);
  if (!lead) {
    const error = new Error('Lead not found');
    error.statusCode = 404;
    throw error;
  }

  lead.assignedTo = finalAssignedTo;
  const updatedLead = await lead.save();

  return await Lead.findById(updatedLead._id)
    .populate('campaignId', 'campaignName platform')
    .populate('clientId', 'companyName')
    .populate('assignedTo', 'name email role');
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLeadStatus,
  assignLead,
};
