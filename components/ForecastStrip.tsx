import { ForecastDay } from '@/types/weather';
import { getWeatherIcon } from '@/lib/weather';

interface ForecastStripProps {
  forecast: ForecastDay[];
}

export default function ForecastStrip({ forecast }: ForecastStripProps) {
  return (
    <div className="col-span-12 lg:col-span-8">
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4">
        <h3 className="text-white text-lg font-semibold mb-4">5-Day Forecast</h3>
        
        <div className="flex gap-4 overflow-x-auto pb-2">
          {forecast.map((day, index) => (
            <div
              key={index}
              className="flex-shrink-0 bg-white/5 backdrop-blur-md rounded-xl p-4 text-center transition-all duration-300 hover:bg-white/10 border border-white/10 min-w-[100px]"
            >
              <div className="text-white/80 text-sm font-semibold mb-2">
                {day.date}
              </div>
              
              <div className="text-3xl mb-2">
                {getWeatherIcon(day.weatherCode)}
              </div>
              
              <div className="text-white/70 text-xs mb-2">
                {day.weatherCondition}
              </div>
              
              <div className="flex justify-center items-center gap-1">
                <div className="text-white text-sm font-semibold">
                  {day.maxTemp}°
                </div>
                <div className="text-white/60 text-xs">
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
