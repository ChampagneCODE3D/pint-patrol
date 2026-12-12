import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { theme as defaultTheme } from '../theme';

export function Header({ title, theme = defaultTheme }) {
  return (
    <View style={styles.container}>
      <View style={styles.logoRow}>
        <View style={[styles.iconCircle, { backgroundColor: theme.surfaceAlt }]}>
          <Ionicons name="beer-outline" size={32} color={theme.raspberryPale} />
        </View>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      </View>
      <Text style={[styles.appName, { color: theme.greenLight }]}>Pint Patrol</Text>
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
    backgroundColor: defaultTheme.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  title: {
    color: defaultTheme.text,
    fontSize: 24,
    fontWeight: '800',
  },
  appName: {
    color: defaultTheme.greenLight,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
});
