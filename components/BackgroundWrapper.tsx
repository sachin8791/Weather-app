'use client';

import { WeatherResponse } from '@/types/weather';

interface BackgroundWrapperProps {
  children: React.ReactNode;
  weatherData: WeatherResponse | null;
}

export default function BackgroundWrapper({ children, weatherData }: BackgroundWrapperProps) {
  const getBackgroundImage = (weatherCode: number): string => {
    // Weather codes from Open-Meteo API
    if (weatherCode === 0) {
      // Clear sky
      return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop';
    } else if (weatherCode === 1 || weatherCode === 2) {
      // Mainly clear, Partly cloudy
      return 'https://images.unsplash.com/photo-1534088388575-1bf87e4e71ec?w=1920&h=1080&fit=crop';
    } else if (weatherCode === 3) {
      // Overcast
      return 'https://images.unsplash.com/photo-1534088388575-1bf87e4e71ec?w=1920&h=1080&fit=crop';
    } else if (weatherCode === 45 || weatherCode === 48) {
      // Fog
      return 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1920&h=1080&fit=crop';
    } else if ((weatherCode >= 51 && weatherCode <= 57) || (weatherCode >= 61 && weatherCode <= 67)) {
      // Rain
      return 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920&h=1080&fit=crop';
    } else if (weatherCode >= 71 && weatherCode <= 77) {
      // Snow
      return 'https://images.unsplash.com/photo-1516604657544-4f4c71ec2c28?w=1920&h=1080&fit=crop';
    } else if (weatherCode >= 80 && weatherCode <= 82) {
      // Rain showers
      return 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920&h=1080&fit=crop';
    } else if (weatherCode >= 85 && weatherCode <= 86) {
      // Snow showers
      return 'https://images.unsplash.com/photo-1516604657544-4f4c71ec2c28?w=1920&h=1080&fit=crop';
    } else if (weatherCode >= 95 && weatherCode <= 99) {
      // Thunderstorm
      return 'https://images.unsplash.com/photo-1605721911519-1b63604c4ec8?w=1920&h=1080&fit=crop';
    }
    // Default sunny background
    return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop';
  };

  const backgroundImage = weatherData 
    ? getBackgroundImage(weatherData.current.weatherCode)
    : 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop';

  return (
    <div 
      className="relative min-h-screen bg-cover bg-center transition-all duration-1000 ease-in-out"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-10">
        {children}
      </div>
    </div>
  );
}
