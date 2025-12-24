import {
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Stack
} from "@mui/material";

export default function AccuracyMeter({ accuracy }) {
  if (!accuracy.overallConfidence) return null;

  const color =
    accuracy.overallConfidence > 80
      ? "success"
      : accuracy.overallConfidence > 60
      ? "warning"
      : "error";

  return (
    <Card sx={{ mb: 4 }} elevation={2}>
      <CardContent>
        <Typography variant="h6">
          Itinerary Confidence
        </Typography>

        <Stack spacing={1} sx={{ mt: 2 }}>
          <LinearProgress
            variant="determinate"
            value={accuracy.overallConfidence}
            color={color}
          />
          <Typography>
            {accuracy.overallConfidence}% Reliable
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
