import {
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudFog,
  HelpCircle,
} from "lucide-react";

function getWeatherIcon(condition) {
  if (!condition) return <HelpCircle className="inline mr-1" />;

  const cond = condition.toLowerCase();

  if (cond.includes("clear")) return <Sun className="inline mr-1 text-yellow-400" />;
  if (cond.includes("cloud")) return <Cloud className="inline mr-1 text-gray-500" />;
  if (cond.includes("rain") || cond.includes("drizzle")) return <CloudRain className="inline mr-1 text-blue-500" />;
  if (cond.includes("snow")) return <Snowflake className="inline mr-1 text-blue-300" />;
  if (cond.includes("storm") || cond.includes("thunder")) return <CloudLightning className="inline mr-1 text-purple-600" />;
  if (cond.includes("fog") || cond.includes("mist") || cond.includes("haze")) return <CloudFog className="inline mr-1 text-gray-400" />;

  return <HelpCircle className="inline mr-1" />;
}

function WeatherCard({ data }) {
  const condition = data.weather[0].main;
  const icon = getWeatherIcon(condition);

  return (
    <div className="bg-white p-6 rounded shadow-lg w-full max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-2 text-blue-700">{data.name}</h2>
      <p className="text-lg text-gray-800 mb-1">Temperature: {data.main.temp} °C</p>
      <p className="text-lg text-gray-800 mb-1">Humidity: {data.main.humidity}%</p>
      <p className="text-lg text-gray-800">
        {icon}
        {condition}
      </p>
    </div>
  );
}

export default WeatherCard;