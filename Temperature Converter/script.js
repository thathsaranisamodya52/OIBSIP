const tempInput = document.getElementById("temp-input");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-btn");
const errorMsg = document.getElementById("error-msg");
const resultValue = document.getElementById("result-value");
const allUnits = document.getElementById("all-units");

const ABSOLUTE_ZERO = {
  C: -273.15,
  F: -459.67,
  K: 0,
};

const UNIT_SYMBOLS = {
  C: "°C",
  F: "°F",
  K: "K",
};

function showError(message) {
  errorMsg.textContent = message;
  tempInput.classList.add("input-error");
  resultValue.textContent = "--";
  allUnits.textContent = "";
}

function clearError() {
  errorMsg.textContent = "";
  tempInput.classList.remove("input-error");
}

function convertTemperature() {
  const rawValue = tempInput.value.trim();

  // 1. Check empty or non-numeric input
  if (rawValue === "" || isNaN(Number(rawValue))) {
    showError("Please enter a valid numeric temperature.");
    return;
  }

  const value = parseFloat(rawValue);
  const from = fromUnit.value;
  const to = toUnit.value;

  // 2. Check absolute zero limits
  if (value < ABSOLUTE_ZERO[from]) {
    showError(
      `Temperature cannot be below absolute zero (${ABSOLUTE_ZERO[from]} ${UNIT_SYMBOLS[from]}).`
    );
    return;
  }

  clearError();

  // 3. Convert input to Celsius first
  let celsius;
  if (from === "C") {
    celsius = value;
  } else if (from === "F") {
    celsius = ((value - 32) * 5) / 9;
  } else {
    celsius = value - 273.15;
  }

  // 4. Convert Celsius to all three scales
  const fahrenheit = (celsius * 9) / 5 + 32;
  const kelvin = celsius + 273.15;

  const convertedMap = {
    C: celsius,
    F: fahrenheit,
    K: kelvin,
  };

  // Format neatly (up to 2 decimal places, removing trailing .00)
  const formatNum = (num) => Number(num.toFixed(2));

  const targetVal = formatNum(convertedMap[to]);
  resultValue.textContent = `${targetVal} ${UNIT_SYMBOLS[to]}`;

  allUnits.textContent = `${formatNum(celsius)} °C  |  ${formatNum(fahrenheit)} °F  |  ${formatNum(kelvin)} K`;
}

// Event Listeners
convertBtn.addEventListener("click", convertTemperature);

tempInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    convertTemperature();
  }
});

swapBtn.addEventListener("click", () => {
  const temp = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = temp;
  if (tempInput.value.trim() !== "") {
    convertTemperature();
  }
});
