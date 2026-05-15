const express = require("express");

const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} = require("../controllers/watchlistController");

const router = express.Router();

router.route("/").get(getWatchlist).post(addToWatchlist);

router.route("/:schemeCode").delete(removeFromWatchlist);

module.exports = router;
