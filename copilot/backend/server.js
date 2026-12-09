require("dotenv").config();

const cors = require("cors");
const express = require("express");
const connectToDatabase = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5175" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "JobTrack API is running",
  });
});

app.use("/api/applications", applicationRoutes);
app.use(errorHandler);

async function startServer() {
  try {
    await connectToDatabase();
    app.listen(PORT, () => {
      console.log(`JobTrack server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("JobTrack server startup failed:", error.message);
    process.exitCode = 1;
  }
}

startServer();
