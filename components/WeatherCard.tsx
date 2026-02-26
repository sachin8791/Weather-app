import { CurrentWeather } from '@/types/weather';
import { getWeatherIcon } from '@/lib/weather';

interface WeatherCardProps {
  weather: CurrentWeather;
  city: string;
  country: string;
}

export default function WeatherCard({ weather, city, country }: WeatherCardProps) {
  return (
    <div className="max-w-xl w-full mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in space-y-4">
        
        {/* Location */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {city}, {country}
          </h2>
          <p className="text-gray-500 text-sm">{weather.date}</p>
          <p className="text-gray-500 text-sm">{weather.time}</p>
        </div>

        {/* Weather Icon and Temperature */}
        <div>
          <div className="text-6xl mb-3">
            {getWeatherIcon(weather.weatherCode)}
          </div>
          <div className="text-6xl font-semibold text-gray-800 mb-2">
            {weather.temperature}°C
          </div>
          <div className="text-lg text-gray-500">
            {weather.weatherCondition}
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-100 rounded-xl p-4 text-center transition duration-200 hover:bg-gray-200">
            <div className="text-gray-500 text-xs mb-1">Feels Like</div>
            <div className="text-gray-800 text-lg font-semibold">
              {weather.feelsLike}°C
            </div>
          </div>
          
          <div className="bg-gray-100 rounded-xl p-4 text-center transition duration-200 hover:bg-gray-200">
            <div className="text-gray-500 text-xs mb-1">Humidity</div>
            <div className="text-gray-800 text-lg font-semibold">
              {weather.humidity}%
            </div>
          </div>
          
          <div className="bg-gray-100 rounded-xl p-4 text-center transition duration-200 hover:bg-gray-200">
            <div className="text-gray-500 text-xs mb-1">Wind Speed</div>
            <div className="text-gray-800 text-lg font-semibold">
              {weather.windSpeed} km/h
            </div>
          </div>
          
          <div className="bg-gray-100 rounded-xl p-4 text-center transition duration-200 hover:bg-gray-200">
            <div className="text-gray-500 text-xs mb-1">Condition</div>
            <div className="text-gray-800 text-lg font-semibold">
              {getWeatherIcon(weather.weatherCode)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
