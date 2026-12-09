const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    jobType: {
      type: String,
      enum: ["Full Time", "Part Time", "Contract", "Internship", "Freelance"],
    },
    workMode: {
      type: String,
      enum: ["On-site", "Hybrid", "Remote"],
    },
    appliedDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      required: true,
      default: "Applied",
      enum: [
        "Applied",
        "Screening",
        "Interview",
        "Technical Round",
        "HR Round",
        "Offer",
        "Rejected",
        "Withdrawn",
      ],
    },
    source: {
      type: String,
      enum: [
        "LinkedIn",
        "Naukri",
        "Indeed",
        "Company Website",
        "Referral",
        "Other",
      ],
    },
    jobUrl: {
      type: String,
      trim: true,
    },
    salary: {
      type: String,
      trim: true,
    },
    recruiterName: {
      type: String,
      trim: true,
    },
    recruiterEmail: {
      type: String,
      trim: true,
      validate: {
        validator: (value) =>
          !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: "Recruiter email must be a valid email address",
      },
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Application", applicationSchema);
