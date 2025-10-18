import { View, Text, StyleSheet } from 'react-native';
import { Cloud, CloudRain } from 'lucide-react-native';

interface WeatherHeaderProps {
  location: string;
  region: string;
  temperature: number;
  condition: string;
  time: string;
  dayHigh: number;
  nightLow: number;
  isRaining: boolean;
}

export default function WeatherHeader({
  location,
  region,
  temperature,
  condition,
  time,
  dayHigh,
  nightLow,
  isRaining,
}: WeatherHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.locationContainer}>
        <Text style={styles.location}>{location}, {region}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>

      <View style={styles.mainWeatherContainer}>
        <View style={styles.temperatureContainer}>
          <Text style={styles.temperature}>{Math.round(temperature)}°</Text>
          {isRaining ? (
            <CloudRain size={80} color="#ffffff" strokeWidth={1.5} />
          ) : (
            <Cloud size={80} color="#ffffff" strokeWidth={1.5} />
          )}
        </View>

        <Text style={styles.condition}>{condition}</Text>

        <Text style={styles.tempRange}>
          Day {dayHigh}° • Night {nightLow}°
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(100, 80, 150, 0.9)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  location: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  time: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
  },
  mainWeatherContainer: {
    alignItems: 'center',
  },
  temperatureContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  temperature: {
    fontSize: 80,
    fontWeight: '300',
    color: '#ffffff',
    marginRight: 20,
  },
  condition: {
    fontSize: 22,
    color: '#ffffff',
    marginBottom: 8,
  },
  tempRange: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
  },
});
