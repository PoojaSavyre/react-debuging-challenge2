const express = require('express');
const { getFlightsByRoute, getFlightById } = require('../data/store');

const router = express.Router();

function flightsListDelayMs() {
  const n = Number(process.env.E2E_FLIGHTS_DELAY_MS || 0);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

router.get('/', async (req, res) => {
  const waitMs = flightsListDelayMs();
  if (waitMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }
  const { origin, destination } = req.query;
  if (!origin || !destination) {
    return res.status(400).json({ error: 'origin and destination are required' });
  }
  const flights = getFlightsByRoute(origin.toUpperCase(), destination.toUpperCase());
  res.json(flights);
});

router.get('/:id', (req, res) => {
  const flight = getFlightById(req.params.id);
  if (!flight) {
    return res.status(404).json({ error: 'Flight not found' });
  }
  res.json(flight);
});

module.exports = router;