const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campaign',
      required: [true, 'Campaign ID is required'],
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Client',
      required: [true, 'Client ID is required'],
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    leadName: {
      type: String,
      required: [true, 'Lead name is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: {
        values: ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'],
        message: '{VALUE} is not a valid lead status',
      },
      default: 'New',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Targeted indexes for fast lookups & filtering
leadSchema.index({ campaignId: 1 });
leadSchema.index({ clientId: 1 });
leadSchema.index({ assignedTo: 1 });
leadSchema.index({ status: 1 });

module.exports = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
