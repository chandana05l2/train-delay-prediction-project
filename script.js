function predictDelay() {
  let distance = document.getElementById("distance").value;
  let weather = document.getElementById("weather").value;
  let result = document.getElementById("result");

  let delay = 0;
  if (distance > 500) delay += 20;
  if (weather === "Rainy") delay += 30;
  if (weather === "Foggy") delay += 40;
  if (weather === "Stormy") delay += 50;

  result.innerHTML = `🚆 Predicted Delay: <b>${delay} minutes</b>`;
}