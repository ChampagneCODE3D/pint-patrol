import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function BreweryCard({ brewery, onViewDetails }) {
  const address = [brewery.address_1, brewery.city, brewery.state_province]
    .filter(Boolean)
    .join(', ');

  return (
    <View style={styles.card}>
      <View style={styles.typeBadge}>
        <Ionicons name="beer-outline" size={15} color="#147B7F" />
        <Text style={styles.typeText}>{brewery.brewery_type || 'Brewery'}</Text>
      </View>
      <Text style={styles.name}>{brewery.name}</Text>
      <Text style={styles.address}>{address || 'Address unavailable'}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => onViewDetails(brewery)}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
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
    borderColor: '#CED8D9',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 18,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EAF4F3',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  typeText: {
    color: '#147B7F',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  name: {
    color: '#202A2E',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 18,
  },
  address: {
    color: '#687678',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  button: {
    height: 52,
    marginTop: 'auto',
    borderRadius: 8,
    backgroundColor: '#147B7F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonPressed: {
    backgroundColor: '#106A6D',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
