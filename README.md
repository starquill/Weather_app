Simple Weather App

A clean and simple weather application that provides real-time weather data for any city. Users can search for a location and get the current temperature, humidity, wind speed, and a dynamic icon representing the weather conditions.
Getty Images

This project is built with modern web technologies and bundled using Webpack.
Features

    City Search: Find current weather information for any city around the world.

    Real-time Data: Displays up-to-date information for:

        Temperature (in Celsius)

        Humidity percentage

        Wind speed (in km/h)

    Dynamic Weather Icons: The displayed icon changes automatically to match the current weather conditions (e.g., Clear, Clouds, Rain, Snow).

    Responsive Design: A clean card-based layout that is functional on different screen sizes.

Technologies Used

    HTML5: For the basic structure and content.

    CSS3: For styling and layout.

    JavaScript (ES6+): For application logic, API calls, and DOM manipulation.

    OpenWeatherMap API: Used to fetch the weather data.

    Webpack: For bundling JavaScript modules, CSS, and other assets.

        webpack-dev-server for a live-reloading development environment.

        html-webpack-plugin to generate the final HTML file.

        style-loader & css-loader to handle CSS imports.

        html-loader to process assets within the HTML file.

Setup and Installation

To get this project running on your local machine, follow these steps.
Prerequisites

    Node.js and npm installed on your system.

    A free API key from OpenWeatherMap.

Installation Steps

    Clone the repository:

    git clone [https://github.com/your-username/weather-app.git](https://github.com/your-username/weather-app.git)
    cd weather-app

    Install the dependencies:

    npm install

    Add your API Key:

        Open the src/index.js file.

        Find the line const apiKey = "675747cb3db0dfb704e6e44bf3b1fdc6";

        Replace the placeholder key with your own OpenWeatherMap API key.

    Run the development server:

    npm start

    This command will start the webpack-dev-server and should automatically open the application in your default web browser at http://localhost:8080.

File Structure

The project is organized with the source code in the src directory and the final bundled output in the dist directory.

weather-app/
├── dist/                # Bundled output (automatically generated)
├── src/
│   ├── images/          # Image assets (icons)
│   ├── index.js         # Main JavaScript file (API logic, DOM manipulation)
│   ├── style.css        # Stylesheet
│   └── template.html    # HTML template file
├── package.json
├── webpack.config.js    # Webpack configuration
└── README.md

Acknowledgements

    Weather data provided by OpenWeatherMap.

    Icons used in this project are from various sources and are for demonstration purposes.