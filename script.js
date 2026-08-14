const apiKey = "d54c6402b98f4f2f356ced42a7c4096b";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".searchbar input");
const searchBtn = document.querySelector(".searchbar button");
const weathericon = document.querySelector(".weathericon");

async function checkWeather(city) {
  // Check if input is empty
  if (city.trim() === "") {
    alert("Please enter a city name");
    return;
  }

  try {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data);

    // Check invalid city
    if (response.status == 404) {
      alert("Please enter a valid city name");
      return;
    }

    // Display weather information
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // Change weather image
    if (data.weather[0].main == "Clear") {
      weathericon.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weathericon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weathericon.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weathericon.src = "images/mist.png";
    } else if (data.weather[0].main == "Clouds") {
      weathericon.src = "images/clouds.png";
    }
  } catch (error) {
    console.log(error);
    alert("Something went wrong. Please try again.");
  }
}

// Search button
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

// Search by pressing Enter
searchBox.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBox.value);
  }
});
