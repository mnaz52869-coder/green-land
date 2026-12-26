
const input = document.querySelector('input');
const searchBtn = document.querySelector('#search-btn');
searchBtn.addEventListener('click', () => {
const apiKey = "2f31469cf9c94ea2b96977bfb347f6d3";
const city = input.value;
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

fetch(url)
  .then(response => response.json())
  .then(data => {  
    console.log(data);
document.getElementById('weather-display').innerHTML = `Temperature: ${data.main.temp-273.15}°C`;});

console.log(city);
});

