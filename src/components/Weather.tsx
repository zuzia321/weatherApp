import { useEffect, useState } from "react";
import { weatherApi } from "../../axios";
import { TCoordinates, TWeather } from "../types/types";
import "../styles/WeatherStyles.css";
import Button from "../components/Button";
import logo from "url:../assets/logoW.png";

const Weather = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [q, setQ] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [lon, setLongitude] = useState<number>(0);
  const [lat, setLatitude] = useState<number>(0);
  const [coordinates, setCoordinates] = useState<TCoordinates[]>([]);
  const [weather, setWeather] = useState<TWeather>();
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const exclude = "current";
  const lang = "pl";
  const units = "metric";
  const appid = "df0ee414be62845ac0b102c731dd94b6";
  const data = new Date().toLocaleString("pl-PL");

  const handleCoordinates = async () => {
    setIsLoading(true);
    try {
      const response = await weatherApi.get("/geo/1.0/direct", {
        params: { q, appid },
      });
      console.log(response);
      if (response.data.length > 0) {
        setCoordinates(response.data);
        setLatitude(response.data[0].lat);
        setLongitude(response.data[0].lon);
      } else {
        setCoordinates([]);
        setWeather(undefined);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (q.trim() !== "") {
      handleCoordinates();
    }
  }, [q]);

  const handleWeather = async () => {
    try {
      const response = await weatherApi.get("/data/2.5/weather", {
        params: { lat, lon, exclude, units, appid, lang },
      });
      console.log(response.data);
      setWeather(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    if (lat && lon) {
      handleWeather();
    }
  }, [lat, lon]);

  const name = coordinates[0]?.local_names?.pl || coordinates[0]?.name || "";

  return (
    <div className="weather-wrapper">
      <img src={logo} className="logo" />
      <h1 className="weather"> Pogoda</h1>
      <input
        className="cityInput"
        placeholder="Podaj miasto"
        onChange={(event) => setCity(event.target.value)}
        value={city}
      ></input>
      <Button type="find" onClick={() => setQ(city)} label="Sprawdź pogodę" />
      {isLoading ? (
        <p>Loading ...</p>
      ) : coordinates.length === 0 && q !== "" ? (
        <p>Nie znaleziono takiego miasta</p>
      ) : (
        weather && (
          <div>
            <div className="WeatherCard">
              <div className="location">
                <h3 className="city">{name}</h3>
                <h3 className="country">{coordinates[0].country}</h3>
              </div>
              <div className="weatherImageContainer">
                <p>{data}</p>
                <h2 className="temp">{weather.main.temp}°C</h2>
                <img
                  className="image"
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                />
              </div>
              <div className="location">
                <p className="description">{weather.weather[0].description}</p>
                <Button
                  type="det"
                  onClick={() => setShowDetails((prev) => !prev)}
                  label={showDetails ? "⏶" : "⏷"}
                />
              </div>
              {showDetails && (
                <div className="details">
                  <p>Odczuwalna: {weather.main.feels_like}°C</p>
                  <p>Wilgotność: {weather.main.humidity}%</p>
                  <p>Wiatr: {weather.wind.speed} km/h</p>
                  <p>Ciśnienie: {weather.main.pressure} hPa</p>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
};
export default Weather;
