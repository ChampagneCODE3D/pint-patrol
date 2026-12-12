import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

export function KeggieHops({ theme, accessibilityLabel }) {
  return (
    <View
      style={styles.cat}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'auto' : 'no-hide-descendants'}
      aria-hidden={!accessibilityLabel}
      pointerEvents="none"
    >
      <View style={[styles.tail, { borderColor: theme.raspberryPale }]} />
      <MaterialCommunityIcons name="beer" size={36} color={theme.raspberryPale} style={styles.body} accessible={false} />
      <View style={[styles.head, { backgroundColor: theme.raspberryPale }]}>
        <View style={[styles.ear, styles.leftEar, { borderBottomColor: theme.raspberryPale }]} />
        <View style={[styles.ear, styles.rightEar, { borderBottomColor: theme.raspberryPale }]} />
        <View style={[styles.eye, { backgroundColor: theme.mascotSky }]} />
        <View style={[styles.eye, { backgroundColor: theme.mascotSky }]} />
      </View>
      <View style={styles.legs}>
        {[0, 1, 2].map((leg) => <View key={leg} style={[styles.leg, { backgroundColor: theme.raspberryPale }]} />)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cat: { width: 54, height: 56 },
  tail: { position: 'absolute', left: 3, top: 26, width: 16, height: 20, borderWidth: 3, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 14 },
  body: { position: 'absolute', left: 12, top: 19 },
  head: { position: 'absolute', left: 19, top: 5, width: 23, height: 20, borderRadius: 9, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  ear: { position: 'absolute', top: -5, width: 0, height: 0, borderLeftWidth: 4, borderRightWidth: 4, borderBottomWidth: 9, borderLeftColor: 'transparent', borderRightColor: 'transparent' },
  leftEar: { left: 0 },
  rightEar: { right: 0 },
  eye: { width: 3, height: 4, borderRadius: 2 },
  legs: { position: 'absolute', left: 21, bottom: 0, width: 19, flexDirection: 'row', justifyContent: 'space-between' },
  leg: { width: 3, height: 8, borderRadius: 2 },
});
