
import "./style.css";

import cloudsIcon from './images/clouds.png';
import clearIcon from './images/clear.png';
import rainIcon from './images/rain.png';
import drizzleIcon from './images/drizzle.png';
import mistIcon from './images/mist.png';
import snowIcon from './images/snow.png';

const apiKey="675747cb3db0dfb704e6e44bf3b1fdc6";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");

console.log(weatherIcon); 
async function checkweather(city) {
    const response= await fetch(apiUrl+city+`&appid=${apiKey}`);

    if(response.status==404){
        document.querySelector(".weather").style.display="none";
        document.querySelector(".error").style.display="block";
    }
    else{
    var data=await response.json();


    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+ "%";
    document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";

    console.log("Weather condition is:", data.weather[0].main);


    if(data.weather[0].main == "Clouds"){
        weatherIcon.src=cloudsIcon
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src=clearIcon
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src=rainIcon
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src=drizzleIcon
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src=mistIcon
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src=snowIcon
    }

    document.querySelector(".weather").style.display="block"
    document.querySelector(".error").style.display="none";
}
}

searchBtn.addEventListener("click",()=>{
    checkweather(searchBox.value);
})
