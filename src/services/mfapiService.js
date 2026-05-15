const axios = require("axios");

const MFAPI_BASE_URL = "https://api.mfapi.in/mf";

// Search schemes
const searchSchemes = async (query) => {
  const response = await axios.get(`${MFAPI_BASE_URL}/search?q=${query}`);

  return response.data;
};

// Fetch fund details
const fetchFundDetails = async (schemeCode) => {
  const response = await axios.get(`${MFAPI_BASE_URL}/${schemeCode}`);

  return response.data;
};

module.exports = {
  searchSchemes,
  fetchFundDetails,
};
