const leadService = require('../services/leadService');

// POST /api/leads
const createLead = async (req, res) => {
  try {
    const lead = await leadService.createLead(req.body);
    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    const status = error.statusCode || 500;
    res.status(status).json({ success: false, message: error.message });
  }
};

// GET /api/leads
const getAllLeads = async (req, res) => {
  try {
    const leads = await leadService.getAllLeads();
    res.status(200).json({ success: true, count: leads.length, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/leads/:id
const getLeadById = async (req, res) => {
  try {
    const lead = await leadService.getLeadById(req.params.id);
    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    const status = error.statusCode || 500;
    res.status(status).json({ success: false, message: error.message });
  }
};

// PATCH /api/leads/:id/status
const updateLeadStatus = async (req, res) => {
  try {
    const lead = await leadService.updateLeadStatus(req.params.id, req.body.status);
    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    const status = error.statusCode || 500;
    res.status(status).json({ success: false, message: error.message });
  }
};

// PATCH /api/leads/:id/assign
const assignLead = async (req, res) => {
  try {
    const lead = await leadService.assignLead(req.params.id, req.body.assignedTo);
    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    const status = error.statusCode || 500;
    res.status(status).json({ success: false, message: error.message });
  }
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLeadStatus,
  assignLead,
};