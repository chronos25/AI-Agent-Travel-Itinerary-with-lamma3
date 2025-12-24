import {
  Card,
  CardContent,
  Typography,
  Divider,
  Stack,
  Chip,
  Box
} from "@mui/material";

export default function ItineraryResult({ itinerary, accuracy }) {
  if (!itinerary || !itinerary.dailyPlan?.length) return null;

  return (
    <Stack spacing={3}>
      {/* Best Time */}
      <Card elevation={3}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            🗓️ Best Time to Visit
          </Typography>
          <Typography color="text.secondary">
            {itinerary.bestTimeToVisit}
          </Typography>
        </CardContent>
      </Card>

      {/* How to Reach */}
      {itinerary.howToReach?.length > 0 && (
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              ✈️ How to Reach
            </Typography>
            <Stack spacing={1}>
              {itinerary.howToReach.map((item, index) => (
                <Typography key={index}>• {item}</Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Daily Plan */}
      {itinerary.dailyPlan.map(day => (
        <Card key={day.day} elevation={2}>
          <CardContent>
            <Chip
              label={`Day ${day.day}`}
              color="secondary"
              sx={{ mb: 1 }}
            />

            <Divider sx={{ mb: 2 }} />

            <Stack spacing={1}>
              {day.morning && (
                <Typography>
                  🌅 <strong>Morning:</strong> {day.morning}
                </Typography>
              )}

              {day.afternoon && (
                <Typography>
                  🌞 <strong>Afternoon:</strong> {day.afternoon}
                </Typography>
              )}

              {day.evening && (
                <Typography>
                  🌙 <strong>Evening:</strong> {day.evening}
                </Typography>
              )}
            </Stack>
          </CardContent>
        </Card>
      ))}

      {/* Local Transport */}
      {itinerary.localTransport && (
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              🚇 Local Transport
            </Typography>
            <Typography color="text.secondary">
              {itinerary.localTransport}
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Tips */}
      {itinerary.tips?.length > 0 && (
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              💡 Travel Tips
            </Typography>
            <Stack spacing={1}>
              {itinerary.tips.map((t, i) => (
                <Typography key={i}>• {t.tip || t}</Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Budget */}
      {itinerary.estimatedBudget && (
        <Card elevation={4}>
          <CardContent>
            <Typography variant="h6">
              💰 Estimated Budget
            </Typography>
            <Typography fontWeight="bold">
              {itinerary.estimatedBudget}
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Accuracy Meter */}
      {accuracy && (
        <Card elevation={4}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              📊 Itinerary Accuracy
            </Typography>
            <Stack spacing={2}>
              <Box>
                <Typography variant="body2">
                  Overall Confidence: <strong>{accuracy.overallConfidence}/10</strong>
                </Typography>
              </Box>
              {accuracy.comments && (
                <Typography variant="body2" color="text.secondary">
                  {accuracy.comments}
                </Typography>
              )}
            </Stack>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
