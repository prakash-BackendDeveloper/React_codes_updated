const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ad_campaign_lead_mgmt';

async function verifyIndexes() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB\n');

  const Campaign = require('./src/models/Campaign');
  const Lead = require('./src/models/Lead');

  // Trigger index sync
  await Campaign.init();
  await Lead.init();

  const campaignIndexes = await Campaign.collection.getIndexes();
  const leadIndexes = await Lead.collection.getIndexes();

  console.log('=== Campaign Indexes ===');
  Object.entries(campaignIndexes).forEach(([name, idx]) => {
    console.log(`  ${name}:`, idx.key);
  });

  console.log('\n=== Lead Indexes ===');
  Object.entries(leadIndexes).forEach(([name, idx]) => {
    console.log(`  ${name}:`, idx.key);
  });

  await mongoose.disconnect();
  console.log('\nDone.');
}

verifyIndexes().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});