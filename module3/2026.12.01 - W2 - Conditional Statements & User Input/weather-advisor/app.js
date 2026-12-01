// Weather Advisor — Workshop 2 mini-project (starter)
const tempInput = document.getElementById("tempInput");
const raining = document.getElementById("raining"); // raining.checked is true or false
const advice = document.getElementById("advice");
const adviseButton = document.getElementById("adviseButton");
const tempLabel = document.getElementById("tempLabel");

// adviseButton.addEventListener("click", function () {
//   // TODO 1: if tempInput.value is empty → advice.innerText = "Please type a temperature." (and nothing else)
//   if (tempInput.value === "") {
//     advice.textContent = "Please type a temperature.";
//   } else {
//     // TODO 2: otherwise convert it: const temperature = Number(tempInput.value);
//     const temperature = +tempInput.value;
//     // TODO 3: give advice and change document.body.style.backgroundColor:
//     //   below 0    → "Freezing! Hat, gloves and a warm coat."   (lightblue)
//     //   0 to 14    → "Cold. Wear a warm jacket."                 (lightcyan)
//     //   15 to 24   → "Nice. A light jacket is enough."           (lightgreen)
//     //   25 and up  → "Hot! T-shirt, water and sun cream."        (orange)
//     if (temperature < 0) {
//       advice.textContent = "Freezing! Hat, gloves and a warm coat.";
//       document.body.style.backgroundColor = "lightblue";
//     } else if (temperature >= 0 && temperature <= 14) {
//       advice.textContent = "Cold. Wear a warm jacket.";
//       document.body.style.backgroundColor = "lightcyan";
//     } else if (temperature >= 15 && temperature <= 24) {
//       advice.textContent = "Nice. A light jacket is enough.";
//       document.body.style.backgroundColor = "lightgreen";
//     } else {
//       advice.textContent = "Hot! T-shirt, water and sun cream.";
//       document.body.style.backgroundColor = "orange";
//     }
//     // TODO 4: if it is raining AND the temperature is below 15 → add " Take an umbrella!"
//     //         hint: if (raining.checked && temperature < 15) {
//     //         advice.innerText = advice.innerText + " Take an umbrella!";
//     // }

//     if (raining.checked && temperature < 15) {
//       advice.textContent = advice.textContent + " Take an umbrella!";
//     }
//     // Check the boundaries: 0, 15 and 25.
//   }
// });

tempInput.addEventListener("input", function () {
  // TODO 1: if tempInput.value is empty → advice.innerText = "Please type a temperature." (and nothing else)
  if (tempInput.value === "") {
    advice.textContent = "Please type a temperature.";
  } else {
    // TODO 2: otherwise convert it: const temperature = Number(tempInput.value);
    const temperature = +tempInput.value;

    // tempLabel.textContent = "Temperature (" + temperature + "°C)";
    tempLabel.textContent = `Temperature (${temperature}°C)`;
    // TODO 3: give advice and change document.body.style.backgroundColor:
    //   below 0    → "Freezing! Hat, gloves and a warm coat."   (lightblue)
    //   0 to 14    → "Cold. Wear a warm jacket."                 (lightcyan)
    //   15 to 24   → "Nice. A light jacket is enough."           (lightgreen)
    //   25 and up  → "Hot! T-shirt, water and sun cream."        (orange)
    if (temperature < 0) {
      advice.textContent = "Freezing! Hat, gloves and a warm coat.";
      document.body.style.backgroundColor = "lightblue";
    } else if (temperature >= 0 && temperature <= 14) {
      advice.textContent = "Cold. Wear a warm jacket.";
      document.body.style.backgroundColor = "lightcyan";
    } else if (temperature >= 15 && temperature <= 24) {
      advice.textContent = "Nice. A light jacket is enough.";
      document.body.style.backgroundColor = "lightgreen";
    } else {
      advice.textContent = "Hot! T-shirt, water and sun cream.";
      document.body.style.backgroundColor = "orange";
    }
    // TODO 4: if it is raining AND the temperature is below 15 → add " Take an umbrella!"
    //         hint: if (raining.checked && temperature < 15) {
    //         advice.innerText = advice.innerText + " Take an umbrella!";
    // }

    if (raining.checked && temperature < 15) {
      advice.textContent = advice.textContent + " Take an umbrella!";
    }
    // Check the boundaries: 0, 15 and 25.
  }
});

tempInput.addEventListener("input", function () {
  // TODO 1: if tempInput.value is empty → advice.innerText = "Please type a temperature." (and nothing else)
  if (tempInput.value === "") {
    advice.textContent = "Please type a temperature.";
  } else {
    // TODO 2: otherwise convert it: const temperature = Number(tempInput.value);
    const temperature = +tempInput.value;

    // tempLabel.textContent = "Temperature (" + temperature + "°C)";
    tempLabel.textContent = `Temperature (${temperature}°C)`;
    // TODO 3: give advice and change document.body.style.backgroundColor:
    //   below 0    → "Freezing! Hat, gloves and a warm coat."   (lightblue)
    //   0 to 14    → "Cold. Wear a warm jacket."                 (lightcyan)
    //   15 to 24   → "Nice. A light jacket is enough."           (lightgreen)
    //   25 and up  → "Hot! T-shirt, water and sun cream."        (orange)

    let content = "";
    let bgColor = "";

    if (temperature < 0) {
      content = "Freezing! Hat, gloves and a warm coat.";
      bgColor = "lightblue";
    } else if (temperature <= 14) {
      content = "Cold. Wear a warm jacket.";
      bgColor = "lightcyan";
    } else if (temperature <= 24) {
      content = "Nice. A light jacket is enough.";
      bgColor = "lightgreen";
    } else {
      content = "Hot! T-shirt, water and sun cream.";
      bgColor = "orange";
    }
    // TODO 4: if it is raining AND the temperature is below 15 → add " Take an umbrella!"
    //         hint: if (raining.checked && temperature < 15) {
    //         advice.innerText = advice.innerText + " Take an umbrella!";
    // }

    if (raining.checked && temperature < 15) {
      content = content + " Take an umbrella!";
    }

    advice.textContent = content;
    document.body.style.backgroundColor = bgColor;
    // Check the boundaries: 0, 15 and 25.
  }
});

// Extension: weather codes (these are the real codes the weather API uses in Workshop 5)
//   0 → "Clear sky"   1–3 → "Partly cloudy"   45–48 → "Fog"   51–67 → "Rain"
//   71–77 → "Snow"    80–82 → "Rain showers"   95 and above → "Thunderstorm"
// Read #codeInput when #codeButton is clicked and show the description in #codeResult.
