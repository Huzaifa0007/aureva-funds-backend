const express = require("express");

const {
  getFundDetails,
  searchFunds,
} = require("../controllers/fundController");

const router = express.Router();

router.get("/search", searchFunds);

router.get("/:schemeCode", getFundDetails);

module.exports = router;
