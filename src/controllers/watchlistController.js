const Watchlist = require("../models/Watchlist");
const asyncHandler = require("../utils/asyncHandler");

// @desc    Get all watchlist items
// @route   GET /api/watchlist
// @access  Public
const getWatchlist = asyncHandler(async (req, res) => {
  const watchlist = await Watchlist.find().sort({ addedAt: -1 });

  res.status(200).json({
    success: true,
    count: watchlist.length,
    data: watchlist,
  });
});

// @desc    Add fund to watchlist
// @route   POST /api/watchlist
// @access  Public
const addToWatchlist = asyncHandler(async (req, res) => {
  const { schemeCode, schemeName } = req.body;

  if (!schemeCode || !schemeName) {
    res.status(400);

    throw new Error("Scheme code and scheme name are required");
  }

  const existingScheme = await Watchlist.findOne({ schemeCode });

  if (existingScheme) {
    res.status(409);

    throw new Error("Scheme already exists in watchlist");
  }

  const newScheme = await Watchlist.create({
    schemeCode,
    schemeName,
  });

  res.status(201).json({
    success: true,
    message: "Scheme added to watchlist",
    data: newScheme,
  });
});

// @desc    Remove fund from watchlist
// @route   DELETE /api/watchlist/:schemeCode
// @access  Public
const removeFromWatchlist = asyncHandler(async (req, res) => {
  const { schemeCode } = req.params;

  const scheme = await Watchlist.findOne({ schemeCode });

  if (!scheme) {
    res.status(404);

    throw new Error("Scheme not found in watchlist");
  }

  await scheme.deleteOne();

  res.status(200).json({
    success: true,
    message: "Scheme removed from watchlist",
  });
});

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};
