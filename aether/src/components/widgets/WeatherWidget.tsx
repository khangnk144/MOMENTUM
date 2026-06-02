import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, CloudRain, MapPin, Sun } from 'lucide-react';

type Weather = {
  temp: number;
  condition: string;
  city: string;
};

type OpenWeatherResponse = {
  main?: {
    temp?: number;
  };
  weather?: Array<{
    main?: string;
  }>;
  name?: string;
  cod?: number | string;
};

const DEFAULT_CITY = 'Hanoi';

function isValidWeather(data: OpenWeatherResponse): data is OpenWeatherResponse & {
  main: { temp: number };
  weather: [{ main: string }];
  name: string;
} {
  return (
    typeof data.main?.temp === 'number' &&
    typeof data.weather?.[0]?.main === 'string' &&
    typeof data.name === 'string'
  );
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const apiKey = process.env.PLASMO_PUBLIC_WEATHER_API_KEY;

  useEffect(() => {
    let cancelled = false;

    const applyWeather = (data: OpenWeatherResponse) => {
      if (!isValidWeather(data)) {
        throw new Error('Weather response is incomplete.');
      }

      if (!cancelled) {
        setWeather({
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
          city: data.name,
        });
      }
    };

    const fetchJson = async (url: string): Promise<OpenWeatherResponse> => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Weather request failed with ${response.status}.`);
      }
      return (await response.json()) as OpenWeatherResponse;
    };

    const fetchByCity = async (city: string) => {
      const data = await fetchJson(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
      );
      applyWeather(data);
    };

    const fetchByCoords = async (lat: number, lon: number) => {
      const data = await fetchJson(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      applyWeather(data);
    };

    const loadWeather = async () => {
      if (!apiKey) {
        setErrorMessage('Add a weather API key to enable live weather.');
        setLoading(false);
        return;
      }

      try {
        if (navigator.geolocation) {
          await new Promise<void>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              (position) => {
                fetchByCoords(position.coords.latitude, position.coords.longitude)
                  .then(resolve)
                  .catch(reject);
              },
              () => {
                fetchByCity(DEFAULT_CITY).then(resolve).catch(reject);
              },
              { timeout: 5000, maximumAge: 30 * 60 * 1000 }
            );
          });
        } else {
          await fetchByCity(DEFAULT_CITY);
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(error instanceof Error ? error.message : 'Weather unavailable.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadWeather();
    return () => {
      cancelled = true;
    };
  }, [apiKey]);

  const condition = weather?.condition.toLowerCase() ?? '';

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, y: -8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl p-4 transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1)',
        minWidth: '180px',
      }}
    >
      {loading ? (
        <div className="flex h-16 items-center justify-center" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
          Loading...
        </div>
      ) : weather ? (
        <div className="flex items-center justify-between gap-4">
          <div>
            <div
              className="leading-none mb-0.5"
              style={{
                fontSize: '2rem',
                fontWeight: 200,
                color: 'white',
                fontFamily: "'Outfit', sans-serif",
                letterSpacing: '-0.02em',
              }}
            >
              {weather.temp}°
            </div>
            <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', fontWeight: 400, marginBottom: '4px' }}>
              {weather.condition}
            </div>
            <div className="flex items-center gap-1" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.38)' }}>
              <MapPin className="h-3 w-3" />
              {weather.city}
            </div>
          </div>
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {condition.includes('rain') ? (
              <CloudRain className="h-6 w-6" style={{ color: 'rgba(147,210,255,0.8)' }} />
            ) : condition.includes('cloud') ? (
              <Cloud className="h-6 w-6" style={{ color: 'rgba(200,220,255,0.7)' }} />
            ) : (
              <Sun className="h-6 w-6" style={{ color: 'rgba(255,220,100,0.85)' }} />
            )}
          </div>
        </div>
      ) : (
        <div className="flex h-16 flex-col justify-center gap-1" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' }}>
          <span>Weather unavailable</span>
          {errorMessage && <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.28)' }}>{errorMessage}</span>}
        </div>
      )}
    </motion.div>
  );
}
