'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface WeeklyAQIChartProps {
  data?: { day: string; aqi: number }[];
}

export default function WeeklyAQIChart({ 
  data = [
    { day: 'Mon', aqi: 42 },
    { day: 'Tue', aqi: 58 },
    { day: 'Wed', aqi: 35 },
    { day: 'Thu', aqi: 72 },
    { day: 'Fri', aqi: 48 },
    { day: 'Sat', aqi: 65 },
    { day: 'Sun', aqi: 38 }
  ]
}: WeeklyAQIChartProps) {
  const getBarColor = (aqi: number) => {
    if (aqi <= 50) return '#10b981';
    if (aqi <= 100) return '#eab308';
    if (aqi <= 150) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 transform transition-all duration-300 hover:bg-white/10 animate-fade-in border border-white/10">
        <h3 className="text-white text-lg font-semibold mb-4">Weekly AQI Levels</h3>
        
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="day" 
              stroke="rgba(255,255,255,0.5)"
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.5)"
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
              domain={[0, 150]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.8)', 
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px'
              }}
              labelStyle={{ color: 'white' }}
            />
            <Bar 
              dataKey="aqi" 
              fill="#fb923c"
              radius={[8, 8, 0, 0]}
              shape={(props: any) => {
                const { x, y, width, height, payload } = props;
                return (
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    fill={getBarColor(payload.aqi)}
                    rx={8}
                    ry={8}
                  />
                );
              }}
            />
          </BarChart>
        </ResponsiveContainer>
        
        {/* Legend */}
        <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-white/70">Good (0-50)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span className="text-white/70">Moderate (51-100)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
