const express = require("express");
const {
  createApplication,
  getApplications,
  getDashboardStatistics,
  getApplicationById,
  updateApplication,
  updateApplicationStatus,
  deleteApplication,
} = require("../controllers/applicationController");

const router = express.Router();

router.route("/").post(createApplication).get(getApplications);
router.get("/dashboard", getDashboardStatistics);
router
  .route("/:id")
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);
router.patch("/:id/status", updateApplicationStatus);

module.exports = router;
