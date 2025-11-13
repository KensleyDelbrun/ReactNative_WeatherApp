import axios from 'axios';
import { WeatherData } from '@/types/weather';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

export const fetchWeatherData = async (city: string): Promise<WeatherData> => {
  try {
    const response = await axios.get<WeatherData>(`${BASE_URL}/forecast.json`, {
      params: {
        key: API_KEY,
        q: city,
        days: 1,
        aqi: 'no',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching weather data with axios:', error);
    throw error;
  }
};
