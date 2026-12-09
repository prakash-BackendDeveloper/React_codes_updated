const mongoose = require("mongoose");
const Application = require("../models/Application");

const searchableFields = ["company", "jobTitle", "location"];
const allowedStatuses = Application.schema.path("status").enumValues;
const activeStatuses = [
  "Applied",
  "Screening",
  "Interview",
  "Technical Round",
  "HR Round",
  "Offer",
];
const interviewStatuses = ["Interview", "Technical Round", "HR Round"];
const editableFields = [
  "company",
  "jobTitle",
  "location",
  "jobType",
  "workMode",
  "appliedDate",
  "status",
  "source",
  "jobUrl",
  "salary",
  "recruiterName",
  "recruiterEmail",
  "notes",
];

function sendError(res, status, message) {
  return res.status(status).json({ success: false, message });
}

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function getEditableFields(body) {
  return Object.fromEntries(
    editableFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]]),
  );
}

function handleControllerError(res, error) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return sendError(res, 400, "Application data is invalid.");
  }

  console.error("Application API error:", error.message);
  return sendError(
    res,
    500,
    "Something went wrong while processing the application.",
  );
}

async function createApplication(req, res) {
  try {
    const application = await Application.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

async function getApplications(req, res) {
  try {
    const { search, status, jobType, workMode, sort = "newest" } = req.query;
    const query = {};

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchExpression = new RegExp(escapedSearch, "i");
      query.$or = searchableFields.map((field) => ({
        [field]: searchExpression,
      }));
    }
    if (status) query.status = status;
    if (jobType) query.jobType = jobType;
    if (workMode) query.workMode = workMode;

    const sortOptions = {
      newest: { appliedDate: -1 },
      oldest: { appliedDate: 1 },
      company_asc: { company: 1 },
      company_desc: { company: -1 },
    };
    const applications = await Application.find(query).sort(
      sortOptions[sort] || sortOptions.newest,
    );

    return res.json({ success: true, data: applications });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

async function getDashboardStatistics(req, res) {
  try {
    const [
      totalApplications,
      activeApplications,
      interviews,
      offers,
      rejected,
    ] = await Promise.all([
      Application.countDocuments(),
      Application.countDocuments({ status: { $in: activeStatuses } }),
      Application.countDocuments({ status: { $in: interviewStatuses } }),
      Application.countDocuments({ status: "Offer" }),
      Application.countDocuments({ status: "Rejected" }),
    ]);

    return res.json({
      success: true,
      data: {
        totalApplications,
        activeApplications,
        interviews,
        offers,
        rejected,
      },
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

async function getApplicationById(req, res) {
  if (!isValidId(req.params.id))
    return sendError(res, 400, "Invalid application ID.");

  try {
    const application = await Application.findById(req.params.id);
    if (!application) return sendError(res, 404, "Application not found.");
    return res.json({ success: true, data: application });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

async function updateApplication(req, res) {
  if (!isValidId(req.params.id))
    return sendError(res, 400, "Invalid application ID.");

  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      getEditableFields(req.body),
      { new: true, runValidators: true },
    );
    if (!application) return sendError(res, 404, "Application not found.");
    return res.json({
      success: true,
      message: "Application updated successfully",
      data: application,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

async function updateApplicationStatus(req, res) {
  if (!isValidId(req.params.id))
    return sendError(res, 400, "Invalid application ID.");

  const { status } = req.body || {};
  if (!allowedStatuses.includes(status))
    return sendError(res, 400, "Invalid application status");

  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );
    if (!application) return sendError(res, 404, "Application not found.");
    return res.json({
      success: true,
      message: "Application status updated successfully",
      data: application,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

async function deleteApplication(req, res) {
  if (!isValidId(req.params.id))
    return sendError(res, 400, "Invalid application ID.");

  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return sendError(res, 404, "Application not found.");
    return res.json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
}

module.exports = {
  createApplication,
  getApplications,
  getDashboardStatistics,
  getApplicationById,
  updateApplication,
  updateApplicationStatus,
  deleteApplication,
};
