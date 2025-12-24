const { generate } = require("../utils/ollama.client.js");
const { evaluatorPrompt } = require("../prompts/evaluator.prompt.js");

async function evaluateItinerary(itinerary, params) {
  const response = await generate(
    evaluatorPrompt(itinerary, params)
  );
  return JSON.parse(response);
}

module.exports = { evaluateItinerary };
