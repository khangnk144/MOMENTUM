import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, CloudRain, Sun } from 'lucide-react';

export function WeatherWidget() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const apiKey = process.env.PLASMO_PUBLIC_WEATHER_API_KEY;

  useEffect(() => {
    const fetchWeather = async (lat: number, lon: number) => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();
        setWeather({
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
          city: data.name,
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching weather:', error);
        setLoading(false);
      }
    };

    const fetchWeatherByCity = async (city: string) => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();
        setWeather({
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
          city: data.name,
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching weather:', error);
        setLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.log('Geolocation error, falling back to city search:', error);
          fetchWeatherByCity('Hanoi'); // Fallback city
        }
      );
    } else {
      fetchWeatherByCity('Hanoi');
    }
  }, [apiKey]);

  if (loading) {
    return (
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[calc(100vw-2rem)] sm:w-80 h-32 flex items-center justify-center">
        <span className="text-white/70">Loading weather...</span>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[calc(100vw-2rem)] sm:w-80 h-32 flex items-center justify-center">
        <span className="text-white/70">Weather unavailable</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 hover:bg-white/15 transition-all duration-300 w-[calc(100vw-2rem)] sm:w-80"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-5xl font-light text-white mb-1">{weather.temp}°C</div>
          <div className="text-white/70 text-sm mb-2">{weather.condition}</div>
          <div className="text-white/50 text-xs">
            {weather.city}
          </div>
        </div>
        <div className="w-12 h-12 flex items-center justify-center">
          {weather.condition.toLowerCase().includes('cloud') ? (
            <Cloud className="w-10 h-10 text-white/60" />
          ) : weather.condition.toLowerCase().includes('rain') ? (
            <CloudRain className="w-10 h-10 text-white/60" />
          ) : (
            <Sun className="w-10 h-10 text-white/60" />
          )}
        </div>
      </div>
    </motion.div>
  );
}

