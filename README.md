✨ Features

    City Search: Find current weather information for any city around the world.

    Real-time Data: Displays up-to-date information for:

        Temperature (in Celsius)

        Humidity percentage

        Wind speed (in km/h)

    Dynamic Weather Icons: The icon changes automatically to match the current weather conditions (e.g., Clear, Clouds, Rain, Snow).

    Responsive Design: A clean card-based layout that functions well on different screen sizes.

🛠️ Technologies Used

    HTML5: For the basic structure and content.

    CSS3: For styling and layout.

    JavaScript (ES6+): For application logic, API calls, and DOM manipulation.

    OpenWeatherMap API: Used to fetch the weather data.

    Webpack: For bundling JavaScript modules, CSS, and other assets.

        webpack-dev-server for a live-reloading development environment.

        html-webpack-plugin to generate the final HTML file.

        style-loader & css-loader to handle CSS imports.

        html-loader to process assets within the HTML file.

🚀 Setup and Installation

To get this project running on your local machine, follow these steps.
Prerequisites

    Node.js and npm (version 14.0.0 or higher) installed on your system.

    A free API key from OpenWeatherMap.

Installation Steps

    Clone the repository:

    git clone [https://github.com/your-username/weather-app.git](https://github.com/your-username/weather-app.git)
    cd weather-app

    Install the dependencies:

    npm install

    Add your API Key:

        Open the src/index.js file.

        Find the line const apiKey = "YOUR_API_KEY_HERE";

        Replace the placeholder key with your own OpenWeatherMap API key.

    Run the development server:

    npm start

    This will start the webpack-dev-server and should automatically open the application at http://localhost:8080.

📁 File Structure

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

🙏 Acknowledgements

    Weather data provided by OpenWeatherMap.

    Badges provided by Shields.io.