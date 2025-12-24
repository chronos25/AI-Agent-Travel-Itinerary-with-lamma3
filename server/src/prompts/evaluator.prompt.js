function evaluatorPrompt(itinerary, params) {
  return `
You are a travel itinerary reviewer.

Evaluate the plan on:
- Practicality
- Logic
- Preference match
- Time feasibility

Score 0–10.

Return JSON only:

{
  "practicality": 0,
  "logic": 0,
  "preferenceMatch": 0,
  "timeFeasibility": 0,
  "overallConfidence": 0,
  "comments": ""
}

Itinerary:
${JSON.stringify(itinerary)}

User request:
${JSON.stringify(params)}
`;
}

module.exports = { evaluatorPrompt };
