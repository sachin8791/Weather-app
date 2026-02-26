import { NextRequest, NextResponse } from 'next/server';
import { searchCity, fetchWeatherData, formatCurrentWeather, formatForecast } from '@/lib/weather';
import { WeatherResponse } from '@/types/weather';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const city = searchParams.get('city');

  if (!city) {
    return NextResponse.json(
      { error: 'City parameter is required' },
      { status: 400 }
    );
  }

  try {
    // Search for city coordinates
    const cityData = await searchCity(city);
    
    if (!cityData) {
      return NextResponse.json(
        { error: 'City not found' },
        { status: 404 }
      );
    }

    // Fetch weather data
    const weatherData = await fetchWeatherData(cityData.latitude, cityData.longitude);
    
    if (!weatherData) {
      return NextResponse.json(
        { error: 'Failed to fetch weather data' },
        { status: 500 }
      );
    }

    // Format response
    const response: WeatherResponse = {
      city: cityData.name,
      country: cityData.country,
      current: formatCurrentWeather(weatherData),
      forecast: formatForecast(weatherData),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
