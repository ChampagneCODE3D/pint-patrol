import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function NavigationControls({ index, count, onPrevious, onNext }) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Previous brewery"
        disabled={count === 0}
        onPress={onPrevious}
        style={({ pressed }) => [
          styles.arrow,
          count === 0 && styles.disabled,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
      </Pressable>
      <Text style={styles.counter}>
        {count === 0 ? '0 of 0' : `${index + 1} of ${count}`}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Next brewery"
        disabled={count === 0}
        onPress={onNext}
        style={({ pressed }) => [
          styles.arrow,
          count === 0 && styles.disabled,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    marginVertical: 14,
  },
  arrow: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6B2AA8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.4,
  },
  counter: {
    minWidth: 70,
    textAlign: 'center',
    color: '#202A2E',
    fontSize: 16,
    fontWeight: '700',
  },
});
