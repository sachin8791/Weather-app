export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  weatherCondition: string;
  date: string;
  time: string;
}

export interface ForecastDay {
  date: string;
  minTemp: number;
  maxTemp: number;
  weatherCode: number;
  weatherCondition: string;
}

export interface WeatherResponse {
  city: string;
  country: string;
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export interface WeatherAPIResponse {
  latitude: number;
  longitude: number;
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  };
}
