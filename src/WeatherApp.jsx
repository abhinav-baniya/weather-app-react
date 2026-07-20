import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from "@mui/material/Typography";
import { useState } from "react";
import "./WeatherApp.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

export default function WeatherApp(){

    let [form, setForm] = useState("");
    const [weather, setWeather] = useState(null);

    const URL="https://api.openweathermap.org/data/2.5/weather"
    const KEY="09b7dbe9c3ddaf74e0ba619494948237"

    let getWeatherInfo = async () =>{
        let RESPONSE= await fetch(`${URL}?q=${form}&appid=${KEY}&units=metric`);
        let JSON_RESPONSE= await RESPONSE.json();

        if(JSON_RESPONSE.cod=="404" || form==""){
            alert("Please enter a valid city name !")
                setWeather(null)
        }else{
            setWeather(JSON_RESPONSE);
        }
        console.log(JSON_RESPONSE)
    }

    let handleCityForm = (event) =>{
        setForm(event.target.value);
    }
    
    let handleSubmit = (event) =>{
        event.preventDefault();
        setForm("");
        getWeatherInfo();
    }


    return (
        <form onSubmit={handleSubmit}>
            <h1>Search weather of any city.</h1>
            <TextField name="form" value={form} id="outlined" label="City Name*" variant="outlined" onChange={handleCityForm}/> <br /> <br />
            <Button type="submit" variant="contained">Contained</Button> <br /> <br /> <br />
        
            {
                weather && (
                    <Card variant="outlined" id="card">
              <CardContent>
               <h2>{weather.name}</h2>
               <p>Temperature: {weather.main.temp} °C</p>
               <p>Feels Like: {weather.main.feels_like} °C</p>
               <p>Wind Speed: {weather.wind.speed} km/h</p>
               <p>Humidity: {weather.main.humidity}%</p>
               <p>Weather: {weather.weather[0].main} ({weather.weather[0].description})</p>
              </CardContent>
            </Card>
                )
            } 
            <footer className="footer"> Developed by Abhinav <a href="https://www.instagram.com/abhinav.baniya?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="><FontAwesomeIcon id="FontAwesomeIconi" icon={faInstagram} /></a><a href="https://www.linkedin.com/in/abhinavbaniya/"><FontAwesomeIcon id="FontAwesomeIconl" icon={faLinkedin} /></a> with ❤️<br /> © {new Date().getFullYear()} <br /></footer> 
        </form>
        
    )
}
