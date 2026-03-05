# 🌦️ Weatherly TUI

A beautiful and modern Terminal User Interface for checking weather, powered by React (Ink) and OpenWeather API.

## ✨ Features
- 🌈 **Beautiful Gradients**: Modern and attractive visual design.
- 📍 **Real-time Search**: Search by any city name.
- 🌡️ **Unit Selection**: Choose between Metric (°C) and Imperial (°F).
- 📅 **5-Day Forecast**: Quick view of upcoming weather conditions.
- ⚡ **Async Updates**: Fast data fetching with loading indicators.

## 🚀 Quick Start

1. **Get an API Key**:
   Sign up at [OpenWeatherMap](https://openweathermap.org/api) and get a free API key.

2. **Setup Environment**:
   ```bash
   cp .env.example .env
   # Edit .env and add your API key
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run the App**:
   ```bash
   npm start
   ```

## ⌨️ Controls
- **Select Units**: Use arrow keys and Enter.
- **Type City**: Type your city name and press Enter.
- **Quit**: Press `Q` or `Esc`.

## 🛠️ Tech Stack
- [Ink](https://github.com/vadimdemedes/ink) (React for CLI)
- [Axios](https://axios-http.com/) (API calls)
- [Chalk](https://github.com/chalk/chalk) & [Gradient-string](https://github.com/bokub/gradient-string) (Styling)
