const express = require('express');
const router = express.Router();
const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLeadStatus,
  assignLead,
} = require('../controllers/leadController');

router.post('/', createLead);
router.get('/', getAllLeads);
router.get('/:id', getLeadById);
router.patch('/:id/status', updateLeadStatus);
router.patch('/:id/assign', assignLead);

module.exports = router;