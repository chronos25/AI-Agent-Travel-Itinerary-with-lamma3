const express = require("express");
const generateItinerary = require("../controllers/itinerary.controller.js");

const router = express.Router();

router.post("/", generateItinerary);

module.exports = router;
