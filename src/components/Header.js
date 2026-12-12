import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { theme as defaultTheme } from '../theme';

export function Header({ title, theme = defaultTheme, isHome = false, brandColor }) {
  return (
    <View style={[styles.container, isHome && styles.homeContainer]}>
      {isHome && (
        <Text style={[styles.homeName, { color: brandColor || theme.text }]}>Pint Patrol</Text>
      )}
      <View style={styles.logoRow}>
        <View style={[styles.iconCircle, isHome && styles.homeIconCircle, { backgroundColor: theme.surfaceAlt }]}>
          <Ionicons name="beer-sharp" size={isHome ? 46 : 38} color={theme.raspberryPale} />
        </View>
        <Text style={[styles.title, isHome && styles.tagline, { color: theme.text }]}>
          {title}
        </Text>
      </View>
      {!isHome && (
        <Text style={[styles.appName, { color: theme.greenLight }]}>Pint Patrol</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 18,
  },
  homeContainer: {
    marginBottom: 28,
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
  homeIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  title: {
    color: defaultTheme.text,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  homeName: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 10,
  },
  tagline: {
    fontSize: 18,
  },
  appName: {
    color: defaultTheme.greenLight,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
});
