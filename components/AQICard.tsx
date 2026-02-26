'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AQICardProps {
  aqi?: number;
}

export default function AQICard({ aqi = 42 }: AQICardProps) {
  const data = [
    { name: 'Current AQI', value: aqi },
    { name: 'Remaining', value: 100 - aqi }
  ];

  const pollutants = [
    { name: 'O3', value: 65, color: 'text-blue-400' },
    { name: 'PM10', value: 45, color: 'text-green-400' },
    { name: 'NO2', value: 32, color: 'text-yellow-400' },
    { name: 'CO', value: 18, color: 'text-purple-400' }
  ];

  const getAQIColor = (value: number) => {
    if (value <= 50) return '#10b981';
    if (value <= 100) return '#eab308';
    if (value <= 150) return '#f97316';
    if (value <= 200) return '#ef4444';
    return '#991b1b';
  };

  const getAQILabel = (value: number) => {
    if (value <= 50) return 'Good';
    if (value <= 100) return 'Moderate';
    if (value <= 150) return 'Unhealthy for Sensitive';
    if (value <= 200) return 'Unhealthy';
    return 'Very Unhealthy';
  };

  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 transform transition-all duration-300 hover:bg-white/10 animate-fade-in border border-white/10">
        <h3 className="text-white text-lg font-semibold mb-4">Air Quality</h3>
        
        <div className="flex items-center justify-between">
          {/* Donut Chart */}
          <div className="relative">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                >
                  <Cell fill={getAQIColor(aqi)} />
                  <Cell fill="rgba(255,255,255,0.1)" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-2xl font-bold text-white">{aqi}</div>
              <div className="text-xs text-white/70">AQI</div>
            </div>
          </div>

          {/* Pollutants List */}
          <div className="flex-1 ml-6">
            <div className="space-y-2">
              {pollutants.map((pollutant) => (
                <div key={pollutant.name} className="flex justify-between items-center">
                  <span className={`text-sm ${pollutant.color}`}>{pollutant.name}</span>
                  <span className="text-white text-sm font-medium">{pollutant.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AQI Status */}
        <div className="mt-4 text-center">
          <div 
            className="text-sm font-medium"
            style={{ color: getAQIColor(aqi) }}
          >
            {getAQILabel(aqi)}
          </div>
          <div className="text-white/60 text-xs mt-1">
            Air quality is {aqi <= 50 ? 'satisfactory' : aqi <= 100 ? 'acceptable' : 'unhealthy'}
          </div>
        </div>
      </div>
    </div>
  );
}
