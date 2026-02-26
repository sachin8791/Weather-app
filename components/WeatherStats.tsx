import { CurrentWeather } from '@/types/weather';

interface WeatherStatsProps {
  weather: CurrentWeather;
}

export default function WeatherStats({ weather }: WeatherStatsProps) {
  const stats = [
    { 
      label: 'Visibility', 
      value: '10 km', 
      icon: '👁️',
      color: 'from-blue-400 to-blue-600'
    },
    { 
      label: 'Wind Speed', 
      value: `${weather.windSpeed} km/h`, 
      icon: '💨',
      color: 'from-green-400 to-green-600'
    },
    { 
      label: 'Humidity', 
      value: `${weather.humidity}%`, 
      icon: '💧',
      color: 'from-cyan-400 to-cyan-600'
    },
    { 
      label: 'Pressure', 
      value: '1013 mb', 
      icon: '📊',
      color: 'from-purple-400 to-purple-600'
    },
    { 
      label: 'UV Index', 
      value: '5', 
      icon: '☀️',
      color: 'from-yellow-400 to-orange-500'
    },
    { 
      label: 'Precipitation', 
      value: '20%', 
      icon: '🌧️',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="bg-white/5 backdrop-blur-md rounded-xl p-5 text-center transform transition-all duration-300 hover:bg-white/10 animate-fade-in border border-white/10"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`text-2xl mb-2 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
              {stat.icon}
            </div>
            <div className="text-white/70 text-xs mb-1">{stat.label}</div>
            <div className="text-white text-lg font-semibold">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
