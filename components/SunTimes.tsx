import { View, Text, StyleSheet } from 'react-native';
import { Sunrise, Sunset } from 'lucide-react-native';

interface SunTimesProps {
  sunrise: string;
  sunset: string;
}

export default function SunTimes({ sunrise, sunset }: SunTimesProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sunArc}>
        <View style={styles.arcLine} />
        <View style={styles.sunPosition} />
      </View>

      <View style={styles.timesContainer}>
        <View style={styles.timeItem}>
          <Sunrise size={20} color="#FFA500" strokeWidth={2} />
          <Text style={styles.timeText}>{sunrise}</Text>
        </View>

        <View style={styles.timeItem}>
          <Sunset size={20} color="#FF6347" strokeWidth={2} />
          <Text style={styles.timeText}>{sunset}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sunArc: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  arcLine: {
    width: 200,
    height: 100,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    borderWidth: 3,
    borderBottomWidth: 0,
    borderColor: '#FFA500',
    opacity: 0.3,
  },
  sunPosition: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFA500',
    top: 20,
    right: 50,
  },
  timesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
