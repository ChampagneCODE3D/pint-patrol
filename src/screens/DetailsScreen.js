import { Ionicons } from '@expo/vector-icons';
import {
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Header } from '../components/Header';
import { theme } from '../theme';

export function DetailsScreen({ route, navigation, theme }) {
  const brewery = route.params?.brewery;

  if (!brewery) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: theme.text }]}>
            Brewery details are unavailable.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const addressLines = [
    brewery.address_1,
    [brewery.city, brewery.state_province].filter(Boolean).join(', '),
    [brewery.postal_code, brewery.country].filter(Boolean).join(' '),
  ].filter(Boolean);

  async function openWebsite() {
    if (!brewery.website_url) return;
    const url = /^https?:\/\//i.test(brewery.website_url)
      ? brewery.website_url
      : `https://${brewery.website_url}`;
    await Linking.openURL(url);
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Brewery Details" theme={theme} />
        <Text style={[styles.name, { color: theme.text }]}>{brewery.name}</Text>

        <View style={[styles.detailsCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.greenLight }]}>Type</Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {brewery.brewery_type
                ? brewery.brewery_type.charAt(0).toUpperCase() +
                  brewery.brewery_type.slice(1)
                : 'Unavailable'}
            </Text>
          </View>

          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.greenLight }]}>Address</Text>
            {addressLines.map((line) => (
              <Text key={line} style={[styles.detailValue, { color: theme.text }]}>
                {line}
              </Text>
            ))}
          </View>

          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.greenLight }]}>Phone</Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {brewery.phone || 'Unavailable'}
            </Text>
          </View>

          <Pressable
            accessibilityRole="link"
            disabled={!brewery.website_url}
            onPress={openWebsite}
            style={({ pressed }) => [
              styles.websiteButton,
              { backgroundColor: theme.green },
              !brewery.website_url && [
                styles.disabledButton,
                { backgroundColor: theme.disabledButton ?? theme.border },
              ],
              pressed && brewery.website_url && styles.pressed,
            ]}
          >
            <Text style={styles.websiteText}>
              {brewery.website_url ? 'Website' : 'Website unavailable'}
            </Text>
            <Ionicons
              name={brewery.website_url ? 'open-outline' : 'close-circle-outline'}
              size={20}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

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
        <Text style={[styles.attribution, { color: theme.textMuted }]}>
          Data provided by Open Brewery DB
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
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
  name: {
    color: theme.text,
    fontSize: 23,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  detailsCard: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    backgroundColor: theme.surface,
    padding: 16,
  },
  detailRow: {
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingVertical: 12,
  },
  detailLabel: {
    color: theme.greenLight,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  detailValue: {
    color: theme.text,
    fontSize: 16,
    lineHeight: 23,
  },
  websiteButton: {
    height: 52,
    borderRadius: 8,
    backgroundColor: theme.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  disabledButton: {
    backgroundColor: theme.border,
  },
  pressed: {
    opacity: 0.82,
  },
  websiteText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  backButton: {
    height: 56,
    borderRadius: 8,
    backgroundColor: theme.raspberry,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  attribution: {
    textAlign: 'center',
    color: theme.textMuted,
    fontSize: 12,
    marginTop: 18,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    color: theme.text,
  },
});
