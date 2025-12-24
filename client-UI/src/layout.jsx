import { Container, Typography, Box } from "@mui/material";

export default function Layout({ children }) {
  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Travel Itinerary Agent
        </Typography>
        {children}
      </Box>
    </Container>
  );
}
