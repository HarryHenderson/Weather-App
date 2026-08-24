const APIKEY = "22a4d5adc3f630d525c0125bca65e2d1";
let lat = 9.072264;
let lon = 7.491302;
let APILINK = `https://api.openweathermap.org/data/4.0/onecall/current?lat=${lat}&lon=${lon}&appid=${APIKEY}`;

async function getWeather() {
  const weatherData = await fetch(APILINK);

  const weather = await weatherData.json();

  return weather;
}

const weatherNow = await getWeather();
console.log(weatherNow);

// for pressure or sunrise or any in weather data : weatherNow.data[0].sunrise
//for description: weatherNow.data[0].weather[0].description