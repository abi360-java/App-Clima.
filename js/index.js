const searchForm = document.querySelector('.search-loaction');
const cityValue = document.querySelector('.search-loaction input');
const cityName = document.querySelector('.city-name p');
const cardBody = document.querySelector('.card-body');
const timeImage = document.querySelector('.time');

const spitOutCelcius = (k) => Math.round(k - 273.15);

const getBackground = (dt) => {
    const date = new Date(dt * 1000);
    const hour = date.getHours();

    if (hour >= 6 && hour < 18) {
        return 'img/day_image.svg';
    } else {
        return 'img/night_image.svg';
    }
};

const updateWeatherApp = (city) => {
    const icon = city.weather[0].icon;

    cityName.textContent = city.name;

    cardBody.innerHTML = `
    <div class="card-mid row">
        <div class="col-8 text-center temp">
          <span>${spitOutCelcius(city.main.temp)}°C</span>
        </div>
        <div class="col-4 condition-temp">
          <p class="condition">${city.weather[0].description}</p>
          <p class="high">${spitOutCelcius(city.main.temp_max)}°C</p>
          <p class="low">${spitOutCelcius(city.main.temp_min)}°C</p>
        </div>
    </div>

    <div class="icon-container card shadow mx-auto">
        <img src="http://openweathermap.org/img/wn/${icon}@2x.png">
    </div>

   <div class="card-bottom px-5 py-4 row">
    <div class="col text-center">
      <p>${spitOutCelcius(city.main.feels_like)}°C</p>
      <span>Sensación térmica</span>
    </div>

    <div class="col text-center">
      <p>${city.main.humidity}%</p>
      <span>Humedad</span>
    </div>

    <div class="col text-center">
      <p>${city.wind.speed} m/s</p>
      <span>Viento</span>
    </div>
</div>
    `;
    
    timeImage.src = getBackground(city.dt);
};

const displayForecast = (data) => {

    const container = document.querySelector('.forecast');
    container.innerHTML = "";

    const usedDays = [];


    const today = new Date();
const todayKey = today.getFullYear() + '-' + (today.getMonth()+1) + '-' + today.getDate();


    data.list.forEach(d => {

    const date = new Date(d.dt * 1000);

    const dayKey = date.getFullYear() + '-' + (date.getMonth()+1) + '-' + date.getDate();

    
    if (dayKey === todayKey) return;

    if (usedDays.includes(dayKey)) return;

    usedDays.push(dayKey);

   

        const icon = d.weather[0].icon.replace('n', 'd');

        let dayName = date.toLocaleDateString('es-ES', { weekday: 'long' });
        dayName = dayName.charAt(0).toUpperCase() + dayName.slice(1);

        container.innerHTML += `
        <div class="card rounded my-3 shadow-lg back-card">

            <div class="card-top text-center">
                <div class="city-name my-3">
                    <p>${dayName}</p>
                    <span>...</span>
                </div>
                <img src="${getBackground(d.dt)}" class="card-img-top time"/>
            </div>

            <div class="card-body">

                <div class="card-mid row">
                    <div class="col-8 text-center temp">
                        <span>${spitOutCelcius(d.main.temp)}°C</span>
                    </div>

                    <div class="col-4 condition-temp">
                        <p class="condition">${d.weather[0].description}</p>
                        <p class="high">${spitOutCelcius(d.main.temp_max)}°C</p>
                        <p class="low">${spitOutCelcius(d.main.temp_min)}°C</p>
                    </div>
                </div>

                <div class="icon-container card shadow mx-auto">
                    <img src="http://openweathermap.org/img/wn/${icon}@2x.png">
                </div>

                <div class="card-bottom px-5 py-4 row">
                    <div class="col text-center">
                        <p>${spitOutCelcius(d.main.feels_like)}°C</p>
                        <span>Sensación Térmica</span>
                    </div>

                    <div class="col text-center">
                        <p>${d.main.humidity}%</p>
                        <span>Humedad</span>
                    </div>

                    <div class="col text-center">
                        <p>${d.wind.speed} m/s</p>
                        <span>Viento</span>
                    </div>
                </div>

            </div>

        </div>
        `;
    });
};

searchForm.addEventListener('submit', e => {
    e.preventDefault();

    const city = cityValue.value.trim();
    searchForm.reset();

    // ✅ MOSTRAR EL TÍTULO
    document.getElementById('tituloForecast').style.display = 'block';

    requestCity(city).then(updateWeatherApp);
    requestForecast(city).then(displayForecast);
});

