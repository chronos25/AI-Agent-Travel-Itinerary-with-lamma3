

const express = require("express");
const cors = require("cors");
const itineraryRoutes = require("./src/routes/itinerary.routes");

const PORT = process.env.PORT || 3001;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/itinerary", itineraryRoutes);


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
