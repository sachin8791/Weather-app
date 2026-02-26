import { CurrentWeather } from '@/types/weather';
import { getWeatherIcon } from '@/lib/weather';

interface MainWeatherCardProps {
  weather: CurrentWeather;
  city: string;
  country: string;
}

export default function MainWeatherCard({ weather, city, country }: MainWeatherCardProps) {
  return (
    <div className="col-span-12 lg:col-span-4 bg-gradient-to-br from-orange-400 to-pink-500 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:shadow-3xl animate-fade-in">
      {/* Location */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white mb-2">
          {city}, {country}
        </h2>
        <p className="text-white/80 text-sm">{weather.date}</p>
        <p className="text-white/80 text-sm">{weather.time}</p>
      </div>

      {/* Weather Icon and Temperature */}
      <div className="flex flex-col items-center mb-8">
        <div className="text-8xl mb-4">
          {getWeatherIcon(weather.weatherCode)}
        </div>
        <div className="text-5xl font-bold text-white mb-2">
          {weather.temperature}°C
        </div>
        <div className="text-xl text-white/90 font-medium">
          {weather.weatherCondition}
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center">
          <div className="text-white/70 text-xs mb-1">Feels Like</div>
          <div className="text-white text-lg font-semibold">
            {weather.feelsLike}°C
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-white/70 text-xs mb-1">Humidity</div>
          <div className="text-white text-lg font-semibold">
            {weather.humidity}%
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-white/70 text-xs mb-1">Wind</div>
          <div className="text-white text-lg font-semibold">
            {weather.windSpeed} km/h
          </div>
        </div>
      </div>

      {/* Forecast Buttons */}
      <div className="grid grid-cols-5 gap-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, index) => (
          <button
            key={day}
            className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/30 transition-all duration-300 border border-white/10"
          >
            <div className="text-white/80 text-xs mb-1">{day}</div>
            <div className="text-white text-lg">
              {index === 0 ? '☀️' : index === 1 ? '⛅' : index === 2 ? '☁️' : index === 3 ? '🌧️' : '🌤️'}
            </div>
            <div className="text-white text-sm font-semibold">
              {20 + index * 2}°
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
