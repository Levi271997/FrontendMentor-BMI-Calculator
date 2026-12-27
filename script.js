const LBS_PER_KG = 2.2046226218;
const LBS_PER_STONE = 14;
const CM_PER_INCH = 2.54;
const INCHES_PER_FOOT = 12;

const HEALTHY_BMI = { min: 18.5, max: 24.9 };

// Anything outside these limits is treated as a typing mistake
const HEIGHT_LIMITS_CM = { min: 50, max: 280 };
const WEIGHT_LIMITS_KG = { min: 2, max: 650 };

const WELCOME_TEXT = "Enter your height and weight and you’ll see your BMI result here";
const CHECK_TEXT = "Please check your height and weight. One of them looks too low or too high.";

const byId = (id) => document.getElementById(id);

const form = byId("calculator");
const metricFields = byId("metric-fields");
const imperialFields = byId("imperial-fields");
const welcome = byId("welcome");
const welcomeText = byId("welcome-text");
const score = byId("score");

// An empty or invalid number input has the value "", which becomes 0 here
const readNumber = (id) => Number(byId(id).value);

const isMetric = () => form.elements.unit.value === "metric";

const isWithin = (value, { min, max }) => value >= min && value <= max;

// Whichever units are shown, the rest of the code works in cm and kg
function readMeasurements() {
  if (isMetric()) {
    return { heightCm: readNumber("height-cm"), weightKg: readNumber("weight-kg") };
  }

  const inches = readNumber("height-ft") * INCHES_PER_FOOT + readNumber("height-in");
  const pounds = readNumber("weight-st") * LBS_PER_STONE + readNumber("weight-lbs");

  return { heightCm: inches * CM_PER_INCH, weightKg: pounds / LBS_PER_KG };
}

function getCategory(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "a healthy weight";
  if (bmi < 30) return "overweight";
  return "obese";
}

function formatWeight(kg) {
  if (isMetric()) return `${kg.toFixed(1)}kgs`;

  // Rounded down to whole pounds, as in the design
  const pounds = Math.floor(kg * LBS_PER_KG);
  return `${Math.floor(pounds / LBS_PER_STONE)}st ${pounds % LBS_PER_STONE}lbs`;
}

function showWelcome(message) {
  welcomeText.textContent = message;
  welcome.hidden = false;
  score.hidden = true;
}

function showScore(heightCm, weightKg) {
  const heightSquared = (heightCm / 100) ** 2;

  // Classify the rounded number, so the label always agrees with the score on screen
  const bmi = (weightKg / heightSquared).toFixed(1);
  const lightest = formatWeight(HEALTHY_BMI.min * heightSquared);
  const heaviest = formatWeight(HEALTHY_BMI.max * heightSquared);

  byId("bmi-value").textContent = bmi;
  byId("bmi-category").textContent = getCategory(Number(bmi));
  byId("bmi-range").textContent = `${lightest} - ${heaviest}`;

  welcome.hidden = true;
  score.hidden = false;
}

function update({ finishedTyping }) {
  const { heightCm, weightKg } = readMeasurements();
  const visibleFields = isMetric() ? metricFields : imperialFields;
  const allValid = [...visibleFields.querySelectorAll("input")].every((input) => input.validity.valid);

  if (allValid && isWithin(heightCm, HEIGHT_LIMITS_CM) && isWithin(weightKg, WEIGHT_LIMITS_KG)) {
    showScore(heightCm, weightKg);
    return;
  }

  // Don't complain about half-typed numbers: wait until the user leaves the field
  const bothEntered = heightCm !== 0 && weightKg !== 0;
  const needsChecking = !allValid || bothEntered;
  showWelcome(finishedTyping && needsChecking ? CHECK_TEXT : WELCOME_TEXT);
}

function showSelectedUnits() {
  metricFields.hidden = !isMetric();
  imperialFields.hidden = isMetric();
}

form.addEventListener("input", () => {
  showSelectedUnits();
  update({ finishedTyping: false });
});

form.addEventListener("change", () => update({ finishedTyping: true }));

// Pressing Enter should not reload the page
form.addEventListener("submit", (event) => {
  event.preventDefault();
  update({ finishedTyping: true });
});

// Some browsers restore form values after a reload, so sync the page once at the start
showSelectedUnits();
update({ finishedTyping: true });
