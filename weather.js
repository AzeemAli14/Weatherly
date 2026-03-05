import React, { useState } from "react";
import { render, Box, Text, useInput, useApp } from "ink";
import TextInput from "ink-text-input";
import SelectInput from "ink-select-input";
import Spinner from "ink-spinner";
import axios from "axios";
import gradient from "gradient-string";
import figures from "figures";
import { DateTime } from "luxon";
import "dotenv/config";

const API_KEY = process.env.OPENWEATHER_API_KEY;

// Shorthand for React.createElement
const h = React.createElement;

const weatherIcons = {
	Clear: "☀️",
	Clouds: "☁️",
	Rain: "🌧️",
	Drizzle: "🌦️",
	Thunderstorm: "⛈️",
	Snow: "❄️",
	Mist: "🌫️",
	Smoke: "💨",
	Haze: "🌫️",
	Dust: "🌪️",
	Fog: "🌫️",
	Sand: "🌪️",
	Ash: "🌋",
	Squall: "🌬️",
	Tornado: "🌪️",
};

const Header = () => (
	h(Box, { flexDirection: "column", marginBottom: 1, alignItems: "center" },
		h(Text, null, gradient.fruit("  W E A T H E R L Y   T U I  ")),
		h(Text, { color: "gray" }, (figures.line || "-").repeat(40))
	)
);

const WeatherCard = ({ data, unit }) => {
	if (!data) return null;

	const { name, main, weather, wind, sys } = data;
	const icon = weatherIcons[weather[0].main] || "🌡️";
	const tempSymbol = unit === "metric" ? "°C" : "°F";

	return h(Box, {
		flexDirection: "column",
		borderStyle: "round",
		borderColor: "cyan",
		padding: 1,
		width: 40
	},
		h(Box, { justifyContent: "space-between" },
			h(Text, { bold: true, color: "yellow" }, `${name}, ${sys.country}`),
			h(Text, { color: "gray" }, DateTime.now().toLocaleString(DateTime.TIME_SIMPLE))
		),
		h(Box, { marginTop: 1, alignItems: "center" },
			h(Text, null, icon + " "),
			h(Box, { flexDirection: "column", marginLeft: 2 },
				h(Text, { bold: true, color: "white" }, `${Math.round(main.temp)}${tempSymbol}`),
				h(Text, { italic: true, color: "cyan" }, weather[0].description)
			)
		),
		h(Box, { marginTop: 1, flexDirection: "column" },
			h(Box, { justifyContent: "space-between" },
				h(Text, { color: "blue" }, "Feels Like: "),
				h(Text, null, `${Math.round(main.feels_like)}${tempSymbol}`)
			),
			h(Box, { justifyContent: "space-between" },
				h(Text, { color: "blue" }, "Humidity: "),
				h(Text, null, `${main.humidity}%`)
			),
			h(Box, { justifyContent: "space-between" },
				h(Text, { color: "blue" }, "Wind: "),
				h(Text, null, `${wind.speed} ${unit === "metric" ? "m/s" : "mph"}`)
			)
		)
	);
};

const ForecastCard = ({ list, unit }) => {
	if (!list) return null;
	const daily = list.filter((_, i) => i % 8 === 0).slice(0, 5);
	const tempSymbol = unit === "metric" ? "°C" : "°F";

	return h(Box, { marginTop: 1, flexDirection: "row" },
		daily.map((day, idx) => (
			h(Box, {
				key: idx,
				flexDirection: "column",
				alignItems: "center",
				borderStyle: "single",
				borderColor: "gray",
				paddingX: 1,
				marginX: 1
			},
				h(Text, { color: "magenta" }, DateTime.fromSeconds(day.dt).toFormat("ccc")),
				h(Text, null, weatherIcons[day.weather[0].main] || "🌡️"),
				h(Text, { bold: true }, `${Math.round(day.main.temp)}${tempSymbol}`)
			)
		))
	);
};

const App = () => {
	const [city, setCity] = useState("");
	const [unit, setUnit] = useState(null);
	const [weather, setWeather] = useState(null);
	const [forecast, setForecast] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const { exit } = useApp();

	useInput((input, key) => {
		if (input === "q" || key.escape) exit();
		if (input === "r" && error) {
			setError(null);
			setCity("");
			setWeather(null);
		}
	});

	const fetchWeather = async (cityName, selectedUnit) => {
		if (!API_KEY || API_KEY === "your_api_key_here" || !API_KEY.length) {
			setError("API key missing. Update .env file.");
			return;
		}

		setLoading(true);
		setError(null);
		try {
			const [currentRes, forecastRes] = await Promise.all([
				axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=${selectedUnit}&appid=${API_KEY}`),
				axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=${selectedUnit}&appid=${API_KEY}`)
			]);
			setWeather(currentRes.data);
			setForecast(forecastRes.data.list);
		} catch (err) {
			setError("City not found or API error.");
		} finally {
			setLoading(false);
		}
	};

	if (!unit) {
		return h(Box, { flexDirection: "column", padding: 1 },
			h(Header),
			h(Text, { bold: true, color: "cyan" }, "Select Units:"),
			h(SelectInput, {
				items: [
					{ label: "Metric (Celsius, m/s)", value: "metric" },
					{ label: "Imperial (Fahrenheit, mph)", value: "imperial" },
				],
				onSelect: (item) => setUnit(item.value)
			})
		);
	}

	return h(Box, { flexDirection: "column", padding: 1 },
		h(Header),
		!weather && !loading && h(Box, { flexDirection: "column" },
			h(Text, { bold: true, color: "cyan" }, "Enter City:"),
			h(Box, { borderStyle: "single", borderColor: "blue", paddingX: 1, width: 30 },
				h(TextInput, {
					value: city,
					onChange: setCity,
					onSubmit: (val) => fetchWeather(val, unit),
					placeholder: "e.g. London, Tokyo..."
				})
			)
		),
		loading && h(Box, { marginTop: 1 },
			h(Text, { color: "yellow" }, h(Spinner, { type: "dots" }), " Fetching weather data...")
		),
		error && h(Box, { marginTop: 1, flexDirection: "column" },
			h(Text, { color: "red" }, `${figures.cross || "x"} ${error}`),
			h(Text, { color: "gray" }, "Press 'R' to reset or 'Q' to quit.")
		),
		weather && !loading && h(Box, { flexDirection: "column" },
			h(WeatherCard, { data: weather, unit: unit }),
			h(ForecastCard, { list: forecast, unit: unit }),
			h(Box, { marginTop: 1 },
				h(Text, { color: "gray" }, `Press 'Q' to quit | City: ${city} | Unit: ${unit}`)
			)
		)
	);
};

render(h(App));
