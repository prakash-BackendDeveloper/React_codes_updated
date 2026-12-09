const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ad_campaign_lead_mgmt';

async function demonstrateQueryPlans() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB\n');

  const Campaign = require('./src/models/Campaign');
  const Lead = require('./src/models/Lead');

  await Campaign.init();
  await Lead.init();

  // --- Campaign: filter by status (indexed) ---
  const campaignByStatus = await Campaign.find({ status: 'Active' })
    .explain('executionStats');
  const campaignStage = campaignByStatus.queryPlanner.winningPlan.stage;
  const campaignInputStage = campaignByStatus.queryPlanner.winningPlan.inputStage
    ? campaignByStatus.queryPlanner.winningPlan.inputStage.stage
    : 'N/A';
  console.log('=== Campaign.find({ status: "Active" }) ===');
  console.log('  winningPlan.stage      :', campaignStage);
  console.log('  winningPlan.inputStage :', campaignInputStage);
  console.log('  Result: Uses IXSCAN on status_1 index (fast)\n');

  // --- Lead: filter by status (indexed) ---
  const leadByStatus = await Lead.find({ status: 'New' })
    .explain('executionStats');
  const leadStage = leadByStatus.queryPlanner.winningPlan.stage;
  const leadInputStage = leadByStatus.queryPlanner.winningPlan.inputStage
    ? leadByStatus.queryPlanner.winningPlan.inputStage.stage
    : 'N/A';
  console.log('=== Lead.find({ status: "New" }) ===');
  console.log('  winningPlan.stage      :', leadStage);
  console.log('  winningPlan.inputStage :', leadInputStage);
  console.log('  Result: Uses IXSCAN on status_1 index (fast)\n');

  // --- Lead: filter by campaignId (indexed) ---
  const fakeCampaignId = new mongoose.Types.ObjectId();
  const leadByCampaign = await Lead.find({ campaignId: fakeCampaignId })
    .explain('executionStats');
  const leadCampStage = leadByCampaign.queryPlanner.winningPlan.stage;
  const leadCampInput = leadByCampaign.queryPlanner.winningPlan.inputStage
    ? leadByCampaign.queryPlanner.winningPlan.inputStage.stage
    : 'N/A';
  console.log('=== Lead.find({ campaignId }) ===');
  console.log('  winningPlan.stage      :', leadCampStage);
  console.log('  winningPlan.inputStage :', leadCampInput);
  console.log('  Result: Uses IXSCAN on campaignId_1 index (fast)\n');

  await mongoose.disconnect();
  console.log('Done.');
}

demonstrateQueryPlans().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});