const { generate } = require("../utils/ollama.client.js");
const { plannerPrompt } = require("../prompts/planner.prompt.js");

async function createItinerary(params) {
  const response = await generate(plannerPrompt(params));
  console.log(response);
  return JSON.parse(response);
}

module.exports = { createItinerary };
    