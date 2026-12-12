import { Ionicons } from '@expo/vector-icons';
import { useEffect, useReducer, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getBreweries, getMeta, getRandomBrewery } from '../api/breweryApi';
import { Header } from '../components/Header';
import { SelectionField } from '../components/SelectionField';
import { useApiData } from '../hooks/useApiData';
import { theme as defaultTheme } from '../theme';

const initialFilters = {
  country: '',
  state: '',
  city: '',
  countries: [],
  states: [],
  cities: [],
};

function filterReducer(state, action) {
  switch (action.type) {
    case 'COUNTRIES':
      return { ...state, countries: action.value };
    case 'COUNTRY':
      return {
        ...state,
        country: action.value,
        state: '',
        city: '',
        states: action.states || [],
        cities: [],
      };
    case 'STATES':
      return { ...state, states: action.value };
    case 'STATE':
      return { ...state, state: action.value, city: '', cities: action.cities || [] };
    case 'CITIES':
      return { ...state, cities: action.value };
    case 'CITY':
      return { ...state, city: action.value };
    default:
      return state;
  }
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function SearchScreen({ navigation, theme, themeMode, onToggleTheme }) {
  const [filters, dispatch] = useReducer(filterReducer, initialFilters);
  const [locationLoading, setLocationLoading] = useState('');
  const [actionError, setActionError] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [randomLoading, setRandomLoading] = useState(false);

  const {
    execute: executeMetaRequest,
    data: metaData,
    loading: metaLoading,
    error: metaError,
  } = useApiData(getMeta);

  useEffect(() => {
    executeMetaRequest().catch(() => {});
  }, [executeMetaRequest]);

  useEffect(() => {
    if (metaData && filters.countries.length === 0) {
      dispatch({
        type: 'COUNTRIES',
        value: Object.keys(metaData.by_country || {}),
      });
    }
  }, [metaData, filters.countries.length]);

  async function handleCountrySelect(country) {
    setActionError('');
    setLocationLoading('state');
    dispatch({ type: 'COUNTRY', value: country, states: [] });

    try {
      const breweries = await getBreweries({ country });
      const states = uniqueSorted(
        breweries
          .filter((brewery) => brewery.brewery_type !== 'closed')
          .map((brewery) => brewery.state_province)
      );
      dispatch({ type: 'COUNTRY', value: country, states });
    } catch (_error) {
      setActionError('Could not load regions for that country.');
    } finally {
      setLocationLoading('');
    }
  }

  async function handleStateSelect(state) {
    setActionError('');
    setLocationLoading('city');
    dispatch({ type: 'STATE', value: state, cities: [] });

    try {
      const breweries = await getBreweries({
        country: filters.country,
        state,
      });
      const cities = uniqueSorted(
        breweries
          .filter((brewery) => brewery.brewery_type !== 'closed')
          .map((brewery) => brewery.city)
      );
      dispatch({ type: 'STATE', value: state, cities });
    } catch (_error) {
      setActionError('Could not load cities for that region.');
    } finally {
      setLocationLoading('');
    }
  }

  async function handleSearch() {
    if (!filters.country || !filters.state || !filters.city) {
      setActionError('Choose a country, region, and city before searching.');
      return;
    }

    setActionError('');
    setSearchLoading(true);
    try {
      const breweries = await getBreweries({
        country: filters.country,
        state: filters.state,
        city: filters.city,
      });
      const openBreweries = breweries.filter(
        (brewery) => brewery.brewery_type !== 'closed'
      );
      navigation.navigate('Results', {
        breweries: openBreweries,
        location: `${filters.city}, ${filters.state}, ${filters.country}`,
      });
    } catch (_error) {
      setActionError('Could not search breweries. Check your connection and try again.');
    } finally {
      setSearchLoading(false);
    }
  }

  async function handleRandom() {
    setActionError('');
    setRandomLoading(true);

    try {
      let brewery = null;
      for (let attempt = 0; attempt < 3 && !brewery; attempt += 1) {
        const candidate = await getRandomBrewery();
        if (candidate?.brewery_type !== 'closed') brewery = candidate;
      }

      if (!brewery) {
        throw new Error('No open brewery was returned');
      }

      navigation.navigate('Details', { brewery });
    } catch (_error) {
      setActionError('Could not load a random brewery. Please try again.');
    } finally {
      setRandomLoading(false);
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.themeRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Switch to ${themeMode === 'dark'
              ? 'light'
              : themeMode === 'light'
                ? 'wireframe'
                : 'dark'} mode`}
            onPress={onToggleTheme}
            style={({ pressed }) => [
              styles.themeButton,
              { borderColor: theme.border, backgroundColor: theme.surfaceAlt },
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons
              name={
                themeMode === 'dark'
                  ? 'sunny-outline'
                  : themeMode === 'light'
                    ? 'color-palette-outline'
                    : 'moon-outline'
              }
              size={18}
              color={theme.text}
            />
            <Text style={[styles.themeText, { color: theme.text }]}>
              {themeMode === 'dark'
                ? 'Light mode'
                : themeMode === 'light'
                  ? 'Wireframe mode'
                  : 'Dark mode'}
            </Text>
          </Pressable>
        </View>
        <Header title="Discover Your Next Brewery" theme={theme} />

        {metaLoading && (
          <View style={styles.initialLoading}>
            <ActivityIndicator size="small" color={theme.greenLight} />
            <Text style={styles.initialLoadingText}>Loading locations...</Text>
          </View>
        )}

        <SelectionField
          label="Country"
          value={filters.country}
          options={filters.countries}
          onSelect={handleCountrySelect}
          disabled={metaLoading || filters.countries.length === 0}
          theme={theme}
        />
        <SelectionField
          label="State / Province / Region"
          value={filters.state}
          options={filters.states}
          onSelect={handleStateSelect}
          disabled={!filters.country || locationLoading === 'state'}
          loading={locationLoading === 'state'}
          theme={theme}
        />
        <SelectionField
          label="City"
          value={filters.city}
          options={filters.cities}
          onSelect={(city) => dispatch({ type: 'CITY', value: city })}
          disabled={!filters.state || locationLoading === 'city'}
          loading={locationLoading === 'city'}
          theme={theme}
        />

        {(actionError || metaError) && (
          <View style={styles.errorBox}>
            <Ionicons name="warning-outline" size={20} color={theme.danger} />
            <Text style={styles.errorText}>{actionError || metaError}</Text>
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          disabled={searchLoading}
          onPress={handleSearch}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
            searchLoading && styles.buttonDisabled,
          ]}
        >
          {searchLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.buttonText}>Search Breweries</Text>
              <Ionicons name="search" size={20} color="#FFFFFF" />
            </>
          )}
        </Pressable>

        <Pressable
          accessibilityRole="button"
          disabled={randomLoading}
          onPress={handleRandom}
          style={({ pressed }) => [
            styles.randomButton,
            pressed && styles.buttonPressed,
            randomLoading && styles.buttonDisabled,
          ]}
        >
          {randomLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.buttonText}>Random Brewery</Text>
              <Ionicons name="shuffle" size={20} color="#FFFFFF" />
            </>
          )}
        </Pressable>

        <Text style={styles.attribution}>Data provided by Open Brewery DB</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  themeRow: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 2,
  },
  themeButton: {
    height: 38,
    borderWidth: 1,
    borderRadius: 19,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  themeText: {
    fontSize: 13,
    fontWeight: '800',
  },
  safeArea: {
    flex: 1,
    backgroundColor: defaultTheme.background,
  },
  content: {
    flexGrow: 1,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
  },
  initialLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  initialLoadingText: {
    color: defaultTheme.textMuted,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 8,
    backgroundColor: defaultTheme.dangerSurface,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    flex: 1,
    color: defaultTheme.danger,
  },
  primaryButton: {
    height: 56,
    borderRadius: 8,
    backgroundColor: defaultTheme.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  randomButton: {
    height: 56,
    borderRadius: 8,
    backgroundColor: defaultTheme.raspberry,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  attribution: {
    textAlign: 'center',
    color: defaultTheme.textMuted,
    fontSize: 12,
    marginTop: 18,
  },
});
