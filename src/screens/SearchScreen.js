import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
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

export function SearchScreen({
  navigation,
  theme,
  themeMode,
  onThemeModeChange,
}) {
  const [filters, dispatch] = useReducer(filterReducer, initialFilters);
  const [locationLoading, setLocationLoading] = useState('');
  const [actionError, setActionError] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [randomLoading, setRandomLoading] = useState(false);
  const isDark = themeMode === 'dark';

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
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.themeRow}>
          <View
            accessibilityRole="radiogroup"
            accessibilityLabel="Color theme"
            style={[
              styles.themeControl,
              { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
            ]}
          >
            {[
              { id: 'dark', label: 'Dark', icon: 'moon-outline' },
              { id: 'light', label: 'Light', icon: 'sunny-outline' },
              { id: 'classic', label: 'Classic', icon: 'glass-pint-outline' },
            ].map((option) => {
              const selected = themeMode === option.id;
              const ThemeIcon = option.id === 'classic' ? MaterialCommunityIcons : Ionicons;
              return (
                <Pressable
                  key={option.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`${option.label} theme`}
                  onPress={() => onThemeModeChange(option.id)}
                  style={({ pressed }) => [
                    styles.themeOption,
                    selected && [
                      styles.themeOptionSelected,
                      { backgroundColor: theme.surface, borderColor: theme.border },
                    ],
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <ThemeIcon
                    name={option.icon}
                    size={15}
                    color={selected ? theme.text : theme.textMuted}
                  />
                  <Text
                    style={[
                      styles.themeText,
                      { color: selected ? theme.text : theme.textMuted },
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Header
          title="Discover Your Next Brewery"
          theme={theme}
          isHome
          brandColor={theme.greenLight}
        />

        {metaLoading && (
          <View style={styles.initialLoading}>
            <ActivityIndicator size="small" color={theme.greenLight} />
            <Text style={[styles.initialLoadingText, { color: theme.textMuted }]}>
              Loading locations...
            </Text>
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
          <View style={[styles.errorBox, { backgroundColor: theme.dangerSurface }]}>
            <Ionicons name="warning-outline" size={20} color={theme.danger} />
            <Text style={[styles.errorText, { color: theme.danger }]}>
              {actionError || metaError}
            </Text>
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          disabled={searchLoading}
          onPress={handleSearch}
          style={({ pressed }) => [
            styles.primaryButton,
            isDark && styles.darkSearchButton,
            !isDark && { backgroundColor: theme.green },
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
            isDark && styles.darkActionButton,
            !isDark && { backgroundColor: theme.raspberry },
            pressed && styles.buttonPressed,
            randomLoading && styles.buttonDisabled,
          ]}
        >
          {randomLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.buttonText}>Random Brewery</Text>
              <View style={styles.randomIcon}>
                <Ionicons name="earth-outline" size={20} color="#FFFFFF" />
                <Ionicons
                  name="help-circle"
                  size={12}
                  color="#FFFFFF"
                  style={[
                    styles.randomIconBadge,
                    { backgroundColor: isDark ? '#744C98' : theme.raspberry },
                  ]}
                />
              </View>
            </>
          )}
        </Pressable>

        <View style={styles.attributionContainer}>
          <Text style={[styles.attribution, { color: theme.textMuted }]}>
            Data provided by Open Brewery DB
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  themeRow: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  themeControl: {
    width: '100%',
    height: 42,
    maxWidth: 320,
    borderWidth: 1,
    borderRadius: 21,
    padding: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeOption: {
    flex: 1,
    height: 34,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 17,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  themeOptionSelected: {
    borderWidth: 1,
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
  darkActionButton: {
    backgroundColor: '#744C98',
  },
  darkSearchButton: {
    backgroundColor: '#237E68',
  },
  randomIcon: {
    width: 25,
    height: 23,
    justifyContent: 'center',
  },
  randomIconBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 6,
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
  attributionContainer: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingTop: 18,
  },
  attribution: {
    textAlign: 'center',
    color: defaultTheme.textMuted,
    fontSize: 12,
  },
});
