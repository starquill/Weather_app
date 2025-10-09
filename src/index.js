
import "./style.css";

const apiKey="675747cb3db0dfb704e6e44bf3b1fdc6";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=berlin";

async function checkweather() {
    const response= await fetch(apiUrl+`apikey`);
}