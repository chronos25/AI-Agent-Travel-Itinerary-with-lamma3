import axios from "axios";

export async function getItinerary(payload) {
  const res = await axios.post(
    "http://localhost:3001/itinerary",
    payload
  );
  return res;
}
