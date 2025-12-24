const axios = require("axios");

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";

async function generate(prompt) {
  const res = await axios.post(`${OLLAMA_URL}/api/generate`, {
    model: "llama3",
    prompt,
    stream: false,
    format: "json"
  });

  return res.data.response;
}

module.exports = { generate };
