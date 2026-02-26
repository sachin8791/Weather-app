import { ForecastDay } from '@/types/weather';
import { getWeatherIcon } from '@/lib/weather';

interface ForecastCardProps {
  forecast: ForecastDay[];
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <div className="max-w-md w-full mx-auto">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-6 transform transition-all duration-500 hover:scale-105 animate-fade-in">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          5-Day Forecast
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {forecast.map((day, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/10"
            >
              <div className="text-xs font-semibold text-white/90 mb-2">
                {day.date}
              </div>
              
              <div className="text-3xl mb-2">
                {getWeatherIcon(day.weatherCode)}
              </div>
              
              <div className="text-xs text-white/70 mb-2">
                {day.weatherCondition}
              </div>
              
              <div className="flex justify-center items-center gap-1">
                <div className="text-sm font-semibold text-white">
                  {day.maxTemp}°
                </div>
                <div className="text-xs text-white/60">
                  {day.minTemp}°
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
