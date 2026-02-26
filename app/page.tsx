'use client';

import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import WeatherCard from '@/components/WeatherCard';
import { WeatherResponse } from '@/types/weather';

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get user's location on initial load
    const fetchLocationWeather = async () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            try {
              // We need to reverse geocode to get city name first
              const geocodingResponse = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?latitude=${latitude}&longitude=${longitude}&count=1`
              );
              const geocodingData = await geocodingResponse.json();
              
              if (geocodingData.results && geocodingData.results.length > 0) {
                const city = geocodingData.results[0].name;
                handleSearch(city);
              }
            } catch (err) {
              console.error('Error fetching weather for current location:', err);
            }
          },
          (error) => {
            console.error('Error getting location:', error);
          }
        );
      }
    };

    fetchLocationWeather();
  }, []);

  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch weather data');
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-sky-100">
      <div className="w-full space-y-8 flex flex-col items-center">
        
        {/* Search Bar - Hidden when loading */}
        {!isLoading && (
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 text-center animate-fade-in">
              <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-700">Fetching weather data...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="flex items-center justify-center">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center animate-fade-in">
              <div className="text-4xl mb-3">⚠️</div>
              <h3 className="text-xl font-semibold text-red-800 mb-2">Oops!</h3>
              <p className="text-red-600">{error}</p>
              <p className="text-red-500 text-sm mt-3">Please try searching for another city.</p>
            </div>
          </div>
        )}

        {/* Weather Card */}
        {weatherData && !isLoading && !error && (
          <WeatherCard
            weather={weatherData.current}
            city={weatherData.city}
            country={weatherData.country}
          />
        )}

        {/* Initial State */}
        {!weatherData && !isLoading && !error && (
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-6">🌤️</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                SkyCast Weather
              </h2>
              <p className="text-gray-600 text-lg">
                Search for a city to get weather information
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
