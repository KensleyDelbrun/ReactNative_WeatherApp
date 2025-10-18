import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Thermometer,
  Wind,
  Droplets,
  Gauge,
  Eye,
  Moon,
  Sun,
} from 'lucide-react-native';
import { fetchWeatherData } from '@/services/weatherService';
import { WeatherData } from '@/types/weather';
import WeatherHeader from '@/components/WeatherHeader';
import WeatherDetail from '@/components/WeatherDetail';
import SunTimes from '@/components/SunTimes';

export default function HomeScreen() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadWeatherData = async () => {
    try {
      setError(null);
      const data = await fetchWeatherData('Port-au-Prince');
      setWeatherData(data);
    } catch (err) {
      setError('Impossible de charger les données météo. Veuillez réessayer.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadWeatherData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadWeatherData();
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6A5ACD" />
        <Text style={styles.loadingText}>Chargement de la météo...</Text>
      </View>
    );
  }

  if (error || !weatherData) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Erreur inconnue'}</Text>
      </View>
    );
  }

  const { location, current } = weatherData;
  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleDateString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const forecast = weatherData.forecast?.forecastday[0];
  const dayHigh = forecast ? Math.round(forecast.day.maxtemp_f) : Math.round(current.temp_f);
  const nightLow = forecast ? Math.round(forecast.day.mintemp_f) : Math.round(current.temp_f);
  const sunrise = forecast?.astro.sunrise || 'N/A';
  const sunset = forecast?.astro.sunset || 'N/A';
  const moonPhase = forecast?.astro.moon_phase || 'N/A';
  const isRaining = current.condition.text.toLowerCase().includes('rain') ||
                    current.condition.text.toLowerCase().includes('shower');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#8B7DB8', '#B8A5D8', '#D8CAE8']}
        style={styles.gradient}
      >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <WeatherHeader
          location={location.name}
          region={location.region}
          temperature={current.temp_f}
          condition={current.condition.text}
          time={`As of ${formatTime(current.last_updated)}`}
          dayHigh={dayHigh}
          nightLow={nightLow}
          isRaining={isRaining}
        />

        <View style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Weather Today in {location.name}</Text>

          <View style={styles.feelsLikeContainer}>
            <Text style={styles.feelsLikeLabel}>Feels Like</Text>
            <Text style={styles.feelsLikeTemp}>{Math.round(current.feelslike_f)}°</Text>
          </View>

          <SunTimes sunrise={sunrise} sunset={sunset} />

          <View style={styles.detailsGrid}>
            <WeatherDetail
              icon={Thermometer}
              label="High / Low"
              value={`${dayHigh}°/${nightLow}°`}
            />

            <WeatherDetail
              icon={Wind}
              label="Wind"
              value={`${Math.round(current.wind_mph)} mph`}
            />

            <WeatherDetail
              icon={Droplets}
              label="Humidity"
              value={`${current.humidity}%`}
            />

            <WeatherDetail
              icon={Thermometer}
              label="Dew Point"
              value={`${Math.round(current.dewpoint_f)}°`}
            />

            <WeatherDetail
              icon={Gauge}
              label="Pressure"
              value={`${current.pressure_in} in`}
            />

            <WeatherDetail
              icon={Sun}
              label="UV Index"
              value={`${current.uv} of 11`}
            />

            <WeatherDetail
              icon={Eye}
              label="Visibility"
              value={`${current.vis_miles} mi`}
            />

            <WeatherDetail
              icon={Moon}
              label="Moon Phase"
              value={moonPhase}
            />
          </View>
        </View>
      </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#8B7DB8',
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 30,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  feelsLikeContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  feelsLikeLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  feelsLikeTemp: {
    fontSize: 48,
    fontWeight: '300',
    color: '#333',
  },
  detailsGrid: {
    gap: 0,
  },
});
