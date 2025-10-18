import { View, Text, StyleSheet } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface WeatherDetailProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export default function WeatherDetail({ icon: Icon, label, value }: WeatherDetailProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon size={20} color="#666" strokeWidth={2} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
  },
  label: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});
