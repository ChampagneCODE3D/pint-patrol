import { View } from 'react-native';

export function PentacleIcon({ size = 15, color, backgroundColor }) {
  const points = Array.from({ length: 5 }, (_, index) => ({
    x: size / 2 + size * 0.4 * Math.sin(index * 4 * Math.PI / 5),
    y: size / 2 - size * 0.4 * Math.cos(index * 4 * Math.PI / 5),
  }));

  return (
    <View style={{ width: size, height: size }} accessible={false}>
      <View style={{ position: 'absolute', width: size, height: size, borderRadius: size / 2, borderWidth: 1, borderColor: color, backgroundColor }} />
      {points.map((point, index) => {
        const next = points[(index + 1) % points.length];
        const width = Math.hypot(next.x - point.x, next.y - point.y);
        return (
          <View
            key={index}
            style={{
              position: 'absolute',
              left: (point.x + next.x - width) / 2,
              top: (point.y + next.y) / 2 - 0.5,
              width,
              height: 1,
              backgroundColor: color,
              transform: [{ rotate: `${Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI}deg` }],
            }}
          />
        );
      })}
    </View>
  );
}
