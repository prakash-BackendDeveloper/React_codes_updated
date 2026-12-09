const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Client',
      required: [true, 'Client ID is required'],
    },
    campaignName: {
      type: String,
      required: [true, 'Campaign name is required'],
      trim: true,
    },
    platform: {
      type: String,
      required: [true, 'Platform is required'],
      enum: {
        values: ['Google Ads', 'Facebook', 'Instagram', 'Other'],
        message: '{VALUE} is not a supported platform',
      },
    },
    budget: {
      type: Number,
      required: [true, 'Budget is required'],
      min: [0, 'Budget cannot be negative'],
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: {
        values: ['Active', 'Paused', 'Completed'],
        message: '{VALUE} is not a valid status',
      },
      default: 'Active',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Targeted Indexes for fast lookups & filtering
campaignSchema.index({ clientId: 1 });
campaignSchema.index({ status: 1 });

module.exports = mongoose.models.Campaign || mongoose.model('Campaign', campaignSchema);
