import {
  Grid,
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent,
  Typography
} from "@mui/material";

export default function ItineraryForm({
  form,
  onChange,
  onSubmit,
  loading
}) {
  return (
    <Card
      sx={{
        mb: 4,
        background:
          "linear-gradient(135deg, #E3F2FD, #FFFFFF)"
      }}
      elevation={3}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Plan Your Trip ✈️
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Destination"
              fullWidth
              value={form.place}
              onChange={e => onChange("place", e.target.value)}
            />
          </Grid>

          <Grid item xs={6} sm={3}>
            <TextField
              label="Days"
              type="number"
              fullWidth
              value={form.days}
              onChange={e => onChange("days", e.target.value)}
            />
          </Grid>

          <Grid item xs={6} sm={3}>
            <TextField
              label="Month"
              fullWidth
              value={form.month}
              onChange={e => onChange("month", e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Interests"
              placeholder="Nature, food, culture..."
              fullWidth
              value={form.interests}
              onChange={e => onChange("interests", e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={onSubmit}
              disabled={loading}
              sx={{ py: 1.2 }}
            >
              {loading ? "Creating itinerary..." : "Generate Itinerary"}
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
