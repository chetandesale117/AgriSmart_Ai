import axios from "axios";

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "demo";
const WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

export interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  rainProbability: number;
}

export interface ForecastDay {
  day: string;
  date: string;
  high: number;
  low: number;
  description: string;
  icon: string;
}

export interface WeatherResponse {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

const mapWeatherIcon = (iconCode: string): string => {
  if (iconCode.startsWith("01")) return "sun";
  if (iconCode.startsWith("02") || iconCode.startsWith("03") || iconCode.startsWith("04")) return "cloud";
  if (iconCode.startsWith("09") || iconCode.startsWith("10")) return "rain";
  if (iconCode.startsWith("11")) return "storm";
  if (iconCode.startsWith("13")) return "snow";
  return "sun";
};

export const fetchCurrentWeather = async (city: string): Promise<CurrentWeather> => {
  try {
    const response = await axios.get(`${WEATHER_BASE_URL}/weather`, {
      params: {
        q: city,
        appid: WEATHER_API_KEY,
        units: "metric",
      },
    });

    const data = response.data;
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      description: data.weather[0].description,
      icon: mapWeatherIcon(data.weather[0].icon),
      rainProbability: data.clouds?.all || 0,
    };
  } catch (error) {
    throw new Error("Failed to fetch weather data");
  }
};

export const fetchForecast = async (city: string): Promise<ForecastDay[]> => {
  try {
    const response = await axios.get(`${WEATHER_BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: WEATHER_API_KEY,
        units: "metric",
      },
    });

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dailyData: Record<string, { temps: number[]; descriptions: string[]; icons: string[] }> = {};

    response.data.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000);
      const dateStr = date.toDateString();
      
      if (!dailyData[dateStr]) {
        dailyData[dateStr] = { temps: [], descriptions: [], icons: [] };
      }
      
      dailyData[dateStr].temps.push(item.main.temp);
      dailyData[dateStr].descriptions.push(item.weather[0].description);
      dailyData[dateStr].icons.push(item.weather[0].icon);
    });

    return Object.entries(dailyData)
      .slice(1, 6) // Get next 5 days
      .map(([dateStr, data]) => {
        const date = new Date(dateStr);
        return {
          day: days[date.getDay()],
          date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          high: Math.round(Math.max(...data.temps)),
          low: Math.round(Math.min(...data.temps)),
          description: data.descriptions[Math.floor(data.descriptions.length / 2)],
          icon: mapWeatherIcon(data.icons[Math.floor(data.icons.length / 2)]),
        };
      });
  } catch (error) {
    throw new Error("Failed to fetch forecast data");
  }
};

export const fetchWeather = async (city: string): Promise<WeatherResponse> => {
  const [current, forecast] = await Promise.all([
    fetchCurrentWeather(city),
    fetchForecast(city),
  ]);

  return { current, forecast };
};
