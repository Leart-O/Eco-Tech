// calculator.js reads the form, calculates the CO2 and shows the result.

// ---------- 1. NUMBERS WE CAN CHANGE ----------

// Emission factors: how many kg of CO2 one kilometre produces.
// They are all in one place, so we only need to change a number once.
//
// Source for all of them: UK government (DESNZ), "Greenhouse gas reporting:
// conversion factors 2026", flat file version 1.2, unit "kg CO2e".
// https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026
// The words after "DESNZ 2026:" tell you which row to look for in the file.
// CHECKED means: we compared the number with the source on 14 December 2026.
const FACTORS = {
  // Car factors are for the WHOLE car. We divide by the number of people later.
  petrolCar: 0.16152,   // DESNZ 2026: Business travel- land, Average car, Petrol, km // CHECKED
  dieselCar: 0.17265,   // DESNZ 2026: Business travel- land, Average car, Diesel, km // CHECKED
  // The electric factor uses UK electricity. Electricity in Kosovo comes mostly
  // from coal, so the real number here is much higher (see HOW-IT-WORKS.md).
  electricCar: 0.02951, // DESNZ 2026: Business travel- land, Average car, Battery Electric Vehicle, km // CHECKED

  // These factors are already for ONE passenger.
  cityBus: 0.10151,     // DESNZ 2026: Business travel- land, Bus, Average local bus, passenger.km // CHECKED
  intercity: 0.03948,   // DESNZ 2026: Business travel- land, Bus, Coach, passenger.km (National rail is 0.03092) // CHECKED
  flight: 0.12576,      // DESNZ 2026: Business travel- air, Short-haul, Economy class, With RF, passenger.km // CHECKED

  walkBike: 0           // Our assumption: no fuel, so no direct CO2 (DESNZ has no row for this)
};

// The user types a number of flights, not kilometres, so we need a typical distance.
// Our assumption: about the distance from Prishtina to Zurich, one way.
// It is a straight line on the map. DESNZ already adds 8% to the flight factor for
// indirect routes (methodology 2026, point 8.38), so we must not add it again.
const KM_PER_FLIGHT = 1120; // CHECKED: calculated from the airport coordinates

// We compare the user with the average person in the EU: kg of CO2 from transport in 2023.
// Source: Our World in Data / Climate Watch, "Per capita CO2 emissions from transport",
// European Union (27), 2023 = 1717.56. It has no data for Kosovo.
// https://ourworldindata.org/grapher/per-capita-co2-transport
const EU_AVERAGE = 1718; // CHECKED

// Below half of the average is "low". Above the average is "high".
// This limit is our own choice. It is not an official rule.
const LOW_LIMIT = EU_AVERAGE / 2;

const WEEKS_PER_YEAR = 52;

// ---------- 2. READING THE FORM ----------

// Reads one field and always gives back a number we can safely use.
function readNumber(id) {
  const input = document.getElementById(id);

  // The browser gives us text. We need a number, because "5" + "5" would be "55".
  // An empty field becomes 0, which is what we want.
  const number = Number(input.value);

  // Nobody can travel minus 10 km, so a negative number counts as 0.
  // badInput is true when the user typed something that is not a number.
  // We show a message, because a silent change would confuse the user.
  if (number < 0 || input.validity.badInput) {
    document.getElementById("warning").hidden = false;
    return 0;
  }
  return number;
}

// ---------- 3. THE CALCULATION ----------

// Gives back the yearly kg of CO2 for each source.
// We keep the sources separate, because we need to find the biggest one later.
function calculateYearly() {
  const fuel = document.getElementById("fuel").value; // "petrolCar", "dieselCar" or "electricCar"

  // There is always at least one person in the car: the driver.
  // This also protects us from dividing by 0. Math.floor removes half people.
  const people = Math.max(1, Math.floor(readNumber("people")));

  return {
    // The people in the car share its CO2, so we divide by them.
    car: readNumber("carKm") * FACTORS[fuel] / people * WEEKS_PER_YEAR,
    cityBus: readNumber("busKm") * FACTORS.cityBus * WEEKS_PER_YEAR,
    intercity: readNumber("intercityKm") * FACTORS.intercity * WEEKS_PER_YEAR,
    // Flights are already per year, so we do not multiply by 52.
    flights: readNumber("flights") * KM_PER_FLIGHT * FACTORS.flight
  };
}

// Finds the source with the most CO2, because that is where a change helps most.
function findBiggest(yearly) {
  let biggest = "none"; // stays "none" if every source is 0
  let highest = 0;
  for (const source in yearly) {
    if (yearly[source] > highest) {
      highest = yearly[source];
      biggest = source;
    }
  }
  return biggest;
}

// Turns the yearly total into one word, because a word is easier to understand than a number.
function getLevel(total) {
  if (total < LOW_LIMIT) return "low";
  if (total <= EU_AVERAGE) return "medium";
  return "high";
}

// ---------- 4. SHOWING THE RESULT ----------

// A small helper, because we put text on the page many times.
function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// Rounds a number and adds commas, because 1,234 is easier to read than 1234.4821.
function format(number) {
  return Math.round(number).toLocaleString("en-GB");
}

function showResult(event) {
  // A form normally reloads the page. We stop that, or the result would disappear.
  event.preventDefault();

  // Hide the old warning. readNumber shows it again if there is still a problem.
  document.getElementById("warning").hidden = true;

  const yearly = calculateYearly();
  const total = yearly.car + yearly.cityBus + yearly.intercity + yearly.flights;
  const walkKm = readNumber("walkKm");
  const result = document.getElementById("result");
  const hint = document.getElementById("hint");

  // If everything is 0, there is nothing to calculate, so we ask for a number.
  if (total === 0 && walkKm === 0) {
    result.hidden = true;
    hint.hidden = false;
    return;
  }
  hint.hidden = true;
  result.hidden = false;

  const level = getLevel(total);
  const percent = Math.round(total / EU_AVERAGE * 100);
  const biggest = findBiggest(yearly);

  setText("weekly", format(total / WEEKS_PER_YEAR));
  setText("yearly", format(total));
  setText("level", level);
  setText("levelText", LEVEL_TEXTS[level]);
  setText("percent", "That is " + format(percent) + "% of the EU average (" + format(EU_AVERAGE) + " kg a year).");

  // A full bar means "the EU average or more". We stop at 100, or it would leave its box.
  document.getElementById("bar").style.transform = "scaleX(" + Math.min(percent, 100) / 100 + ")";

  // The class name ("low", "medium" or "high") gives the sign its colour in style.css.
  document.getElementById("resultSign").className = "sign " + level;

  // We also write the level on the page itself. style.css uses it to show
  // more cars, more CO2 and a dirty sky when the result is high.
  document.body.dataset.level = level;

  // Walking has no CO2, so it does not change the total.
  // We show what the same distance in a petrol car would produce, so the user sees why it matters.
  const saved = walkKm * WEEKS_PER_YEAR * (FACTORS.petrolCar - FACTORS.walkBike);
  setText("walking", walkKm > 0
    ? "Driving your walking and cycling distance alone in a petrol car would add about " + format(saved) + " kg a year."
    : "");

  setText("biggest", biggest === "none"
    ? "You have no CO2 from transport. Here are 3 ideas:"
    : "Your biggest source is: " + SOURCE_NAMES[biggest] + ". Here are 3 ideas:");

  // Empty the list first, or the tips from the last calculation would stay there.
  const list = document.getElementById("tips");
  list.innerHTML = "";
  for (const tip of TIPS[biggest]) {
    const item = document.createElement("li");
    item.textContent = tip;
    list.appendChild(item);
  }

  // On a phone the result is below the form, so we move the page to it.
  // "output" also contains the warning, so the user sees both.
  document.getElementById("output").scrollIntoView();
}

// Start the calculation when the user presses the button or the Enter key.
document.getElementById("calculator").addEventListener("submit", showResult);
