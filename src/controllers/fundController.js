const asyncHandler = require("../utils/asyncHandler");

const { fetchFundDetails, searchSchemes } = require("../services/mfapiService");

const cache = require("../utils/cache");

// Helper function to parse dd-mm-yyyy
const parseDate = (dateString) => {
  const [day, month, year] = dateString.split("-");

  return new Date(year, month - 1, day);
};

// @desc    Get fund details with cleaned NAV data
// @route   GET /api/funds/:schemeCode
// @access  Public
const getFundDetails = asyncHandler(async (req, res) => {
  const { schemeCode } = req.params;

  // Check cache first
  const cachedData = cache.get(schemeCode);

  if (cachedData) {
    return res.status(200).json({
      success: true,
      cached: true,
      ...cachedData,
    });
  }

  if (!schemeCode) {
    res.status(400);

    throw new Error("Scheme code is required");
  }

  const fundData = await fetchFundDetails(schemeCode);

  if (!fundData || !fundData.data) {
    res.status(404);

    throw new Error("Fund data not found");
  }

  // Clean + transform NAV data
  const cleanedNavData = fundData.data
    .map((item) => ({
      date: parseDate(item.date),
      nav: Number(item.nav),
    }))
    .filter((item) => !isNaN(item.nav))
    .sort((a, b) => a.date - b.date);

  const responseData = {
    meta: {
      schemeCode,
      schemeName: fundData.meta?.scheme_name || "Unknown Fund",
    },

    navData: cleanedNavData,
  };

  // Store in cache
  cache.set(schemeCode, responseData);

  res.status(200).json({
    success: true,
    cached: false,
    ...responseData,
  });
});

// @desc    Search mutual fund schemes
// @route   GET /api/funds/search
// @access  Public
const searchFunds = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    res.status(400);

    throw new Error("Search query is required");
  }

  const results = await searchSchemes(q);

  res.status(200).json({
    success: true,
    count: results.length,
    data: results,
  });
});

module.exports = {
  getFundDetails,
  searchFunds,
};
