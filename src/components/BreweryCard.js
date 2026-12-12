import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme as defaultTheme } from '../theme';

export function BreweryCard({ brewery, onViewDetails, theme = defaultTheme }) {
  const address = [brewery.address_1, brewery.city, brewery.state_province]
    .filter(Boolean)
    .join(', ');

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={[styles.typeBadge, { backgroundColor: theme.surfaceAlt }]}>
        <Ionicons name="beer-outline" size={15} color={theme.greenLight} />
        <Text style={[styles.typeText, { color: theme.greenLight }]}>
          {brewery.brewery_type || 'Brewery'}
        </Text>
      </View>
      <Text style={[styles.name, { color: theme.text }]}>{brewery.name}</Text>
      <Text style={[styles.address, { color: theme.textMuted }]}>{address || 'Address unavailable'}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => onViewDetails(brewery)}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.green },
          pressed && [
            styles.buttonPressed,
            theme.greenPressed && { backgroundColor: theme.greenPressed },
          ],
        ]}
      >
        <Text style={styles.buttonText}>View Details</Text>
        <Ionicons name="information-circle-outline" size={20} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 270,
    borderWidth: 1,
    borderColor: defaultTheme.border,
    borderRadius: 12,
    backgroundColor: defaultTheme.surface,
    padding: 18,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: defaultTheme.surfaceAlt,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  typeText: {
    color: defaultTheme.greenLight,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  name: {
    color: defaultTheme.text,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 18,
  },
  address: {
    color: defaultTheme.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  button: {
    height: 52,
    marginTop: 'auto',
    borderRadius: 8,
    backgroundColor: defaultTheme.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonPressed: {
    backgroundColor: '#2F7E69',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
