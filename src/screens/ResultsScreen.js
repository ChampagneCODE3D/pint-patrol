import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { BreweryCard } from '../components/BreweryCard';
import { Header } from '../components/Header';
import { NavigationControls } from '../components/NavigationControls';
import { theme } from '../theme';

export function ResultsScreen({ route, navigation, theme }) {
  const { breweries = [], location = '' } = route.params || {};
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = Math.min(screenWidth - 44, 476);

  function scrollTo(nextIndex) {
    if (breweries.length === 0) return;
    const boundedIndex = Math.max(0, Math.min(nextIndex, breweries.length - 1));
    setIndex(boundedIndex);
    listRef.current?.scrollToIndex({ index: boundedIndex, animated: true });
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Header title="Brewery Results" theme={theme} />
        <Text style={[styles.location, { color: theme.greenLight }]}>
          {location || 'Brewery search results'}
        </Text>

        {breweries.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={44} color={theme.greenLight} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No breweries found</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              Try a nearby city or another region from the search screen.
            </Text>
          </View>
        ) : (
          <>
            <FlatList
              ref={listRef}
              data={breweries}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              snapToAlignment="center"
              decelerationRate="fast"
              snapToInterval={cardWidth}
              getItemLayout={(_, itemIndex) => ({
                length: cardWidth,
                offset: cardWidth * itemIndex,
                index: itemIndex,
              })}
              onMomentumScrollEnd={(event) => {
                const nextIndex = Math.round(event.nativeEvent.contentOffset.x / cardWidth);
                setIndex(Math.max(0, Math.min(nextIndex, breweries.length - 1)));
              }}
              renderItem={({ item }) => (
                <View style={{ width: cardWidth }}>
                  <BreweryCard
                    brewery={item}
                    theme={theme}
                    onViewDetails={(brewery) =>
                      navigation.navigate('Details', { brewery })
                    }
                  />
                </View>
              )}
            />
            <NavigationControls
              index={index}
              count={breweries.length}
              onPrevious={() => scrollTo(index - 1)}
              onNext={() => scrollTo(index + 1)}
              theme={theme}
            />
          </>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backButton,
            { backgroundColor: theme.raspberry },
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
  },
  content: {
    flex: 1,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  location: {
    textAlign: 'center',
    color: theme.greenLight,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  emptyState: {
    flex: 1,
    minHeight: 280,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    color: theme.text,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyText: {
    color: theme.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  backButton: {
    height: 56,
    borderRadius: 8,
    backgroundColor: theme.raspberry,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
  },
  pressed: {
    opacity: 0.82,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
