const { createItinerary } = require("../services/planner.service.js");
const { evaluateItinerary } = require("../services/evaluator.service.js");

async function generateItinerary(req, res) {
  try {
    const params = req.body;

    const plan = await createItinerary(params);
    //const accuracy = await evaluateItinerary(plan, params);

    res.json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to generate itinerary"
    });
  }
}

module.exports = generateItinerary;
