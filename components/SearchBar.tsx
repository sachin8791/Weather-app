'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [recentCities, setRecentCities] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      updateRecentCities(city.trim());
      setCity('');
    }
  };

  const updateRecentCities = (newCity: string) => {
    const updated = [newCity, ...recentCities.filter(c => c !== newCity)].slice(0, 5);
    setRecentCities(updated);
    localStorage.setItem('recentCities', JSON.stringify(updated));
  };

  const handleRecentClick = (cityName: string) => {
    onSearch(cityName);
    setCity('');
  };

  return (
    <div className="w-full flex gap-8" style={{ paddingLeft: '300px', paddingRight: '300px' }}>
      <form onSubmit={handleSubmit} className="relative flex-1">
        {/* Search Icon */}
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search for a city..."
          className="w-full h-10 pl-19 pr-6 py-4 bg-white border border-gray-300 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-gray-900 text-lg"
          disabled={isLoading}
          style={{ maxWidth: '584px', height: '40px', paddingLeft: '10px' }}
        />
      </form>

      {recentCities.length > 0 && (
        <div className="bg-blue-100 rounded-2xl p-4 min-w-[200px]">
          <p className="text-gray-700 text-sm mb-3 font-medium">Recent searches:</p>
          <div className="flex flex-col gap-2">
            {recentCities.map((cityName) => (
              <button
                key={cityName}
                onClick={() => handleRecentClick(cityName)}
                className="px-3 py-2 text-sm bg-white hover:bg-gray-100 rounded-lg transition-all duration-200 text-gray-700 text-left"
              >
                {cityName}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
