Weather Report Application
==========================

A responsive Weather Report Web Application built using React and Tailwind CSS.
This application allows users to search for any city and view real-time weather
data fetched from the OpenWeatherMap API.

------------------------------------------------------------

Features
--------

- Search weather by city name
- Real-time temperature in Celsius
- Displays humidity, wind speed, pressure, and feels-like temperature
- Loading state handling
- Error handling for invalid city names or API failures
- Responsive design using Flexbox and Grid
- Styled with Tailwind CSS
- Clean component-based architecture

------------------------------------------------------------

Tech Stack
----------

- React (Create React App)
- Axios
- Tailwind CSS
- OpenWeatherMap API

------------------------------------------------------------

Project Structure
-----------------

src/
 ├── components/
 │     └── Weather.jsx
 ├── App.js
 ├── index.js
 └── index.css

------------------------------------------------------------

Installation
------------

1. Clone the repository:
   git clone https://github.com/your-username/weather-app.git

2. Navigate into the project:
   cd weather-app

3. Install dependencies:
   npm install

4. Start the development server:
   npm start

------------------------------------------------------------

Environment Variables
---------------------

Create a .env file in the root directory and add:

REACT_APP_WEATHER_KEY=your_api_key_here

Restart the server after adding the API key.

------------------------------------------------------------

Future Improvements
-------------------

- Add weather icons
- Add 5-day forecast
- Add geolocation support
- Add dark/light mode
- Deploy to Vercel or Netlify

------------------------------------------------------------

Outcome
-------

A fully functional, responsive Weather Application that dynamically fetches
and displays real-time weather data based on user input.

