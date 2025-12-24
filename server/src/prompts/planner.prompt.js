function plannerPrompt(params) {
  const {
    place,
    days,
    fromCity,
    month,
    interests,
    travelStyle,
    transport
  } = params;

  return `
You are a professional travel planner.

Create a realistic travel itinerary.

Rules:
- Do not overpack days
- Assume average travel pace
- No hallucinated timings

User input:
Destination: ${place}
Days: ${days}
From: ${fromCity}
Month: ${month}
Interests: ${interests}
Travel style: ${travelStyle}
Transport preference: ${transport}

Return STRICT JSON only:

{
  "bestTimeToVisit": "",
  "howToReach": [],
  "dailyPlan": [
    {
      "day": 1,
      "morning": "",
      "afternoon": "",
      "evening": ""
    }
  ],
  "localTransport": "",
  "tips": [],
  "estimatedBudget": ""
}
`;
}

module.exports = { plannerPrompt };
