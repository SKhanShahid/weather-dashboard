const apiKey = "88021d5a044447d2e8b03a333dd184d8";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apiUrlCoords = "https://api.openweathermap.org/data/2.5/weather?units=metric";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const errorDiv = document.querySelector(".error");
const weatherDiv = document.querySelector(".weather");

// Function to update the UI with weather data
function updateWeatherUI(data) {
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // Update weather icon based on the weather condition
    const weatherCondition = data.weather[0].main;
    if (weatherCondition === "Clouds") {
        weatherIcon.src = "images/clouds.png";
    } else if (weatherCondition === "Clear") {
        weatherIcon.src = "images/clear.png";
    } else if (weatherCondition === "Rain") {
        weatherIcon.src = "images/rain.png";
    } else if (weatherCondition === "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    } else if (weatherCondition === "Mist") {
        weatherIcon.src = "images/mist.png";
    } else if (weatherCondition === "Snow") {
        weatherIcon.src = "images/snow.png";
    }
    
    // Show the weather section and hide the error message
    weatherDiv.style.display = "block";
    errorDiv.style.display = "none";
}

// Function to handle API requests by city name
async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        if (!response.ok) { // Check if the response was successful
            throw new Error('City not found');
        }
        const data = await response.json();
        updateWeatherUI(data);
    } catch (error) {
        // Show error message and hide weather section
        errorDiv.innerHTML = error.message === 'City not found' ? 'Invalid city name' : 'An error occurred';
        errorDiv.style.display = "block";
        weatherDiv.style.display = "none";
    }
}

// Function to handle API requests by coordinates
async function checkWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(`${apiUrlCoords}&lat=${lat}&lon=${lon}&appid=${apiKey}`);
        if (!response.ok) {
            throw new Error('An error occurred while fetching weather data.');
        }
        const data = await response.json();
        updateWeatherUI(data);
    } catch (error) {
        errorDiv.innerHTML = 'Could not fetch weather for your location.';
        errorDiv.style.display = "block";
        weatherDiv.style.display = "none";
    }
}

// Function to get the user's location
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        errorDiv.innerHTML = "Geolocation is not supported by this browser.";
        errorDiv.style.display = "block";
        weatherDiv.style.display = "none";
    }
}

function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    checkWeatherByCoords(lat, lon);
}

function showError(error) {
    switch(error.code) {
        case error.PERMISSION_DENIED:
            errorDiv.innerHTML = "User denied the request for Geolocation.";
            break;
        case error.POSITION_UNAVAILABLE:
            errorDiv.innerHTML = "Location information is unavailable.";
            break;
        case error.TIMEOUT:
            errorDiv.innerHTML = "The request to get user location timed out.";
            break;
        case error.UNKNOWN_ERROR:
            errorDiv.innerHTML = "An unknown error occurred.";
            break;
    }
    errorDiv.style.display = "block";
    weatherDiv.style.display = "none";
}

// Event listener for the search button
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Call getLocation when the page loads
window.addEventListener("load", getLocation);