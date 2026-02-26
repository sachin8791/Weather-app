'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ForecastDay } from '@/types/weather';

interface ForecastChartProps {
  forecast: ForecastDay[];
}

export default function ForecastChart({ forecast }: ForecastChartProps) {
  const data = forecast.map((day, index) => ({
    day: day.date,
    maxTemp: day.maxTemp,
    minTemp: day.minTemp,
    index: index
  }));

  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 transform transition-all duration-300 hover:bg-white/10 animate-fade-in">
        <h3 className="text-white text-lg font-semibold mb-4">Forecast Weather</h3>
        
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="day" 
              stroke="rgba(255,255,255,0.5)"
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.5)"
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.8)', 
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px'
              }}
              labelStyle={{ color: 'white' }}
            />
            <Line 
              type="monotone" 
              dataKey="maxTemp" 
              stroke="#fb923c" 
              strokeWidth={3}
              dot={{ fill: '#fb923c', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="minTemp" 
              stroke="#60a5fa" 
              strokeWidth={3}
              dot={{ fill: '#60a5fa', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
        
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
            <span className="text-white/70 text-sm">Max Temp</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span className="text-white/70 text-sm">Min Temp</span>
          </div>
        </div>
      </div>
    </div>
  );
}
