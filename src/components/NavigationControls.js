import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme as defaultTheme } from '../theme';
import { PrideAccent } from './PrideAccent';

export function NavigationControls({ index, count, onPrevious, onNext, theme = defaultTheme, compact = false }) {
  return (
    <View style={[styles.row, compact && styles.compactRow]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Previous brewery"
        disabled={count === 0}
        onPress={onPrevious}
        style={({ pressed }) => [
          styles.arrow,
          { backgroundColor: theme.secondaryButton },
          count === 0 && styles.disabled,
          pressed && styles.pressed,
        ]}
      >
        <PrideAccent theme={theme} backgroundColor={theme.secondaryButton} circular />
        <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
      </Pressable>
      <Text style={[styles.counter, { color: theme.brand }]}>
        {count === 0 ? '0 of 0' : `${index + 1} of ${count}`}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Next brewery"
        disabled={count === 0}
        onPress={onNext}
        style={({ pressed }) => [
          styles.arrow,
          { backgroundColor: theme.secondaryButton },
          count === 0 && styles.disabled,
          pressed && styles.pressed,
        ]}
      >
        <PrideAccent theme={theme} backgroundColor={theme.secondaryButton} circular />
        <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  compactRow: { marginVertical: 6 },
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
    backgroundColor: defaultTheme.raspberry,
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
    color: defaultTheme.brand,
    fontSize: 16,
    fontWeight: '700',
  },
});
