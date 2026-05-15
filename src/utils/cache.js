const NodeCache = require("node-cache");

const cache = new NodeCache({
  stdTTL: 60 * 60, // 1 hour
  checkperiod: 120,
});

module.exports = cache;
