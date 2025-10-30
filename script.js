const apikey = "";
let city = "Manolo Fortich";

let img = document.getElementById("img");
let weatherData = document.getElementById("weatherData");

const api =
  `http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

console.log(api);

function apiFetching() {
  fetch(api)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      let temp = data.main.temp;
      let icon = data.weather[0].icon;

      let iconURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;
      weatherData.innerHTML = temp;
      img.src = iconURL;
    });
}

apiFetching();
