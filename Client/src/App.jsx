
import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Accurate sky/weather-themed images
const weatherBackgrounds = {
  clear: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80",
  clouds: "https://images.unsplash.com/photo-1523473827532-6fdb30f0f7c2?auto=format&fit=crop&w=1920&q=80",
  rain: "https://images.unsplash.com/photo-1527766833261-b09c3163a791?auto=format&fit=crop&w=1920&q=80",
  snow: "https://images.unsplash.com/photo-1608889175117-7c76b1eb9d86?auto=format&fit=crop&w=1920&q=80",
  thunderstorm: "https://images.unsplash.com/photo-1595433562696-ae54e4c2fe45?auto=format&fit=crop&w=1920&q=80",
  fog: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80",
};

const defaultImage = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80";

const getWeatherBackgroundImage = (condition) => {
  if (!condition) {
    console.warn("No weather condition provided.");
    return defaultImage;
  }

  const cond = condition.toLowerCase();
  console.log("Normalized weather condition:", cond);

  if (cond.includes("clear")) return weatherBackgrounds.clear;
  if (cond.includes("cloud")) return weatherBackgrounds.clouds;
  if (cond.includes("rain") || cond.includes("drizzle")) return weatherBackgrounds.rain;
  if (cond.includes("snow")) return weatherBackgrounds.snow;
  if (cond.includes("thunder") || cond.includes("storm")) return weatherBackgrounds.thunderstorm;
  if (cond.includes("fog") || cond.includes("mist") || cond.includes("haze") || cond.includes("smoke")) return weatherBackgrounds.fog;

  console.warn(`Unrecognized condition "${cond}", using default image.`);
  return defaultImage;
};

function App() {
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = async (city) => {
    try {
      const response = await fetch(`http://localhost:5000/api/weather?city=${city}`);
      const data = await response.json();
      console.log("API response:", data);
      console.log("Weather main:", data.weather?.[0]?.main);
      console.log("Weather description:", data.weather?.[0]?.description);
      if (data.error) {
        alert(data.error);
      } else {
        setWeatherData(data);
      }
    } catch (error) {
      alert("Failed to fetch weather data.");
      console.error(error);
    }
  };

  const condition = weatherData?.weather?.[0]?.main;
  const backgroundImage = getWeatherBackgroundImage(condition);

  useEffect(() => {
    if (!backgroundImage) {
      console.warn("No background image to apply.");
      return;
    }
  
    console.log("Preloading background image:", backgroundImage);
  
    const img = new Image();
    img.src = backgroundImage;
  
    img.onload = () => {
      document.body.style.backgroundImage = `url(${backgroundImage})`;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
      document.body.style.backgroundAttachment = "fixed";
      console.log("Background applied successfully.");
    };
  
    img.onerror = () => {
      console.error("Failed to load background image. Falling back to default.");
      document.body.style.backgroundImage = `url(${defaultImage})`;
    };
  
    return () => {
      document.body.style.backgroundImage = "";
    };
  }, [backgroundImage]);

  return (
    <div className="flex flex-col min-h-screen text-white">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-10 pb-24 transition-all duration-700">
        <div className="w-full max-w-4xl bg-white/70 backdrop-blur-md rounded-xl p-6 shadow-lg text-black">
          <SearchBar onSearch={handleSearch} />
          {weatherData && <WeatherCard data={weatherData} />}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
