import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export function Header({ title }) {
  return (
    <View style={styles.container}>
      <View style={styles.logoRow}>
        <View style={styles.iconCircle}>
          <Ionicons name="beer-outline" size={32} color="#F4C542" />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.appName}>Pint Patrol</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 18,
  },
  logoRow: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#EAF4F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  title: {
    color: '#202A2E',
    fontSize: 24,
    fontWeight: '800',
  },
  appName: {
    color: '#147B7F',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
});
