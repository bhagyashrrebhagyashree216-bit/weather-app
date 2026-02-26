// Weatherstack API Configuration
const API_KEY = 'a7dc47543a155558d82e65459b3afa51';
const API_URL = 'http://api.weatherstack.com/current';

// Get weather data for a city
async function getWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    showLoading();
    hideError();
    hideWeatherResult();
    
    try {
        const response = await fetch(`${API_URL}?access_key=${API_KEY}&query=${encodeURIComponent(city)}`);
        const data = await response.json();
        
        if (data.error) {
            showError(data.error.info || 'Failed to fetch weather data');
            return;
        }
        
        displayWeather(data);
    } catch (error) {
        showError('Network error. Please check your connection and try again.');
        console.error('Error fetching weather:', error);
    } finally {
        hideLoading();
    }
}

// Display weather data on the page
function displayWeather(data) {
    const location = data.location;
    const current = data.current;
    
    // Location info
    document.getElementById('cityName').textContent = location.name;
    document.getElementById('country').textContent = `${location.country}, ${location.region}`;
    document.getElementById('localTime').textContent = `Local Time: ${location.localtime}`;
    
    // Weather main info
    document.getElementById('weatherIcon').src = current.weather_icons[0];
    document.getElementById('temp').textContent = current.temperature;
    document.getElementById('weatherDescription').textContent = current.weather_descriptions[0];
    
    // Weather details
    document.getElementById('feelsLike').textContent = current.feelslike;
    document.getElementById('humidity').textContent = current.humidity;
    document.getElementById('windSpeed').textContent = current.wind_speed;
    document.getElementById('pressure').textContent = current.pressure;
    document.getElementById('visibility').textContent = current.visibility;
    document.getElementById('uvIndex').textContent = current.uv_index;
    
    showWeatherResult();
}

// UI Helper functions
function showLoading() {
    document.getElementById('loading').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading').classList.add('hidden');
}

function showError(message) {
    const errorElement = document.getElementById('error');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

function hideError() {
    document.getElementById('error').classList.add('hidden');
}

function showWeatherResult() {
    document.getElementById('weatherResult').classList.remove('hidden');
}

function hideWeatherResult() {
    document.getElementById('weatherResult').classList.add('hidden');
}

// Allow Enter key to trigger search
document.getElementById('cityInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        getWeather();
    }
});

// Load default weather on page load (optional)
window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('cityInput').value = 'London';
    getWeather();
});
