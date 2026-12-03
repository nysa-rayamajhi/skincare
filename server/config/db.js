const dns = require('dns');
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    // Fallback to public DNS if local DNS refuses SRV lookups (common on Windows)
    if (error.code === 'ECONNREFUSED' || error.message.includes('querySrv')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await mongoose.connect(process.env.MONGODB_URI);
      return;
    }
    throw error;
  }
};

module.exports = connectDB;

