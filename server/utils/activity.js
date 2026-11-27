const Activity = require('../models/Activity');

const recordActivity = async (type, message, actor, metadata = {}) => {
  await Activity.create({ type, message, actor, metadata });
};

module.exports = recordActivity;

