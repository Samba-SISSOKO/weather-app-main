import city from "../../config/city.json";

export default async function handler(req, res) {
  const { latitude, longitude, city: cityName } = city;

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,visibility&daily=sunrise,sunset&timezone=UTC`,
  );

  const data = await response.json();

  res.status(200).json({
    name: cityName,
    timezone: 0,
    dt: data.current_weather.time,

    main: {
      temp: data.current_weather.temperature,
      humidity: data.hourly.relativehumidity_2m[0],
      feels_like: data.current_weather.temperature,
    },

    wind: {
      speed: data.current_weather.windspeed,
      deg: data.current_weather.winddirection,
    },

    visibility: data.hourly.visibility[0],

    weather: [
      {
        description: "Current weather",
        icon: "01d",
      },
    ],

    sys: {
      sunrise: data.daily.sunrise[0],
      sunset: data.daily.sunset[0],
      country: "",
    },
  });
}
