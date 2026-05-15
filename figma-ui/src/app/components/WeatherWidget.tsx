import { motion } from 'motion/react';
import { Cloud, CloudRain, Sun } from 'lucide-react';

export function WeatherWidget() {
  // Mock weather data
  const weather = {
    temp: 72,
    condition: 'Partly Cloudy',
    high: 78,
    low: 65,
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 hover:bg-white/15 transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-5xl font-light text-white mb-1">{weather.temp}°</div>
          <div className="text-white/70 text-sm mb-2">{weather.condition}</div>
          <div className="text-white/50 text-xs">
            H:{weather.high}° L:{weather.low}°
          </div>
        </div>
        <Cloud className="w-10 h-10 text-white/60" />
      </div>
    </motion.div>
  );
}
