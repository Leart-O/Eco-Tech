// content.js holds the texts that the calculator shows.
// They are separate from the maths, so we can change a sentence without touching the logic.

// Three tips for each source of CO2.
// The names (car, cityBus, intercity, flights) must match the names used in calculator.js.
const TIPS = {
  car: [
    "Share the car. If two people travel together, each person's CO2 is cut in half.",
    "Choose one short car trip that you make every week and walk or cycle it instead.",
    "For trips between cities, take the bus or the train instead of driving alone."
  ],
  cityBus: [
    "Walk or cycle the shortest bus trips. Getting off one or two stops early also counts.",
    "Keep choosing the bus over driving alone. A full bus shares its CO2 between many people.",
    "Do several things in one trip, so you need fewer journeys each week."
  ],
  intercity: [
    "You already use one of the better options for long trips. Try not to replace it with a car.",
    "If there is a train on your route, compare it with the bus. Trains usually produce less CO2.",
    "Combine visits: one longer stay needs fewer journeys than several short ones."
  ],
  flights: [
    "Replace one flight a year with a bus or train journey, if the route makes it possible.",
    "Fly less often and stay longer. Two short holidays need twice as many flights as one long one.",
    "Before you book, ask if you really need to go. Some meetings and events work well online."
  ],
  // Used when the person only walks or cycles, so there is no CO2 to reduce.
  none: [
    "Keep going! Walking and cycling produce no exhaust gases at all.",
    "Invite a friend who usually goes by car to walk or cycle with you.",
    "When a trip is too long to walk or cycle, try the bus or the train before the car."
  ]
};

// One short sentence for each level.
const LEVEL_TEXTS = {
  low: "Your travel produces less than half of the EU average.",
  medium: "Your travel is between half of the EU average and the full average.",
  high: "Your travel produces more than the EU average."
};

// The names of the sources as the reader sees them.
const SOURCE_NAMES = {
  car: "car",
  cityBus: "city bus",
  intercity: "intercity bus or train",
  flights: "flights"
};
