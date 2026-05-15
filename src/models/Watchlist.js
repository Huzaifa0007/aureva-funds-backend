const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
  schemeCode: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },

  schemeName: {
    type: String,
    required: true,
    trim: true,
  },

  addedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Watchlist", watchlistSchema);
