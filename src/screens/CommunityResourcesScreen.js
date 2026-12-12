import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackBar } from '../components/BackBar';
import { KeggieHops } from '../components/KeggieHops';
import { PipScene } from '../components/PipScene';
import { PrideAccent } from '../components/PrideAccent';
import { selectCommunityResources } from '../data/communityResources';
import { selectDisabilityResources } from '../data/disabilityResources';

export function CommunityResourcesScreen({ route, navigation, theme }) {
  const { country = '', region = '', city = '' } = route.params || {};
  const [linkError, setLinkError] = useState('');
  const [category, setCategory] = useState('community');
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const compact = width < 600 && height - insets.top - insets.bottom < 850;
  const selector = category === 'community' ? selectCommunityResources : selectDisabilityResources;
  const groups = selector({ country, region, city });
  const location = [city, region, country].filter(Boolean).join(', ');

  async function openResource(resource) {
    setLinkError('');
    try {
      await Linking.openURL(resource.url);
    } catch (error) {
      console.warn('Unable to open community resource:', resource.url, error);
      setLinkError(`Could not open ${resource.name}. You can visit ${resource.url} in your browser.`);
    }
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
      <BackBar onBack={() => navigation.goBack()} theme={theme} showFlags compact={compact}>
        {theme.prideColors && (
          <View style={styles.portal}>
            <PipScene theme={theme} compact symbolPosition="bottom" accessibilityLabel="Progress Pride portal with Pip-Pip" />
          </View>
        )}
      </BackBar>
      <ScrollView contentContainerStyle={styles.content}>
        <View accessibilityRole="radiogroup" accessibilityLabel="Resource category" style={styles.categories}>
          {[{ id: 'community', label: 'LGBTQIA+' }, { id: 'disability', label: 'Disability & accessibility' }].map((option) => (
            <Pressable key={option.id} accessibilityRole="radio" accessibilityLabel={`${option.label} resources`} accessibilityState={{ checked: category === option.id }}
              onPress={() => { setCategory(option.id); setLinkError(''); }}
              style={({ pressed }) => [styles.category, { borderColor: theme.brand, backgroundColor: category === option.id ? theme.surfaceAlt : theme.surface }, pressed && styles.pressed]}>
              <Text style={{ color: theme.brand, textAlign: 'center' }}>{option.label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.titleRow}>
          <Text accessibilityRole="header" style={[styles.title, { color: theme.brand }]}>{category === 'community' ? 'LGBTQIA+ Community Resources' : 'Disability & Accessibility Resources'}</Text>
          {category === 'disability' && (
            <View style={styles.mascot}>
              <KeggieHops theme={theme} accessibilityLabel="Keggie Hops, a three-legged cat with a beer-glass body" />
              <Text style={[styles.mascotName, { color: theme.brand }]}>Keggie Hops</Text>
            </View>
          )}
        </View>
        <Text style={[styles.location, { color: theme.greenLight }]}>{location || 'International community resources'}</Text>
        <Text style={[styles.intro, { color: theme.textMuted }]}>
          Resources use your search location, without another dropdown. Coverage is curated, not exhaustive; check the service area and eligibility of each organisation.
        </Text>
        {linkError !== '' && <Text accessibilityRole="alert" style={[styles.error, { color: theme.danger }]}>{linkError}</Text>}
        {[
          { title: 'National', items: groups.national, empty: country ? `No verified national entry is bundled for ${country} yet. International resources remain available below.` : 'No country was selected; international resources are available below.' },
          { title: 'Province, state, and local', items: groups.local, empty: 'No verified subnational entry matches this search yet. This does not mean local services do not exist.' },
          { title: 'International and online', items: groups.international },
        ].map((group) => (
          <View key={group.title} style={styles.group}>
            <Text accessibilityRole="header" style={[styles.groupTitle, { color: theme.greenLight }]}>{group.title}</Text>
            {group.items.length === 0 && <Text style={[styles.intro, { color: theme.textMuted }]}>{group.empty}</Text>}
            {group.items.map((resource) => (
              <Pressable key={resource.id} accessibilityRole="link" accessibilityLabel={`Open ${resource.name} website (${resource.location})`} onPress={() => openResource(resource)}
                style={({ pressed }) => [styles.card, { backgroundColor: theme.surface, borderColor: theme.border }, pressed && styles.pressed]}>
                <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={12} />
                <Text style={[styles.resourceTitle, { color: theme.brand }]}>{resource.name}</Text>
                <Text style={[styles.resourceLocation, { color: theme.greenLight }]}>{resource.location}</Text>
                <Text style={[styles.description, { color: theme.text }]}>{resource.description}</Text>
                <View style={styles.website}>
                  <Ionicons name="globe-outline" size={18} color={theme.brand} accessible={false} />
                  <Text style={[styles.websiteText, { color: theme.brand }]}>Visit website</Text>
                </View>
              </Pressable>
            ))}
          </View>
        ))}
        <Text style={[styles.intro, { color: theme.textMuted }]}>Links checked December 12, 2026. These external organisations are not affiliated with Pint Patrol. This directory is not emergency care; Alcohol Support remains a separate resource page.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  portal: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 22 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  title: { flex: 1, fontSize: 24, fontWeight: '800' },
  mascot: { alignItems: 'center', maxWidth: 85 },
  mascotName: { fontSize: 11, fontWeight: '700', textAlign: 'center' },
  categories: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  category: { flex: 1, minHeight: 44, borderWidth: 1, borderRadius: 8, padding: 8, justifyContent: 'center' },
  location: { fontSize: 14, fontWeight: '700', marginBottom: 8 },
  intro: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  error: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  group: { marginBottom: 12 },
  groupTitle: { fontSize: 17, fontWeight: '700', marginBottom: 10 },
  card: { minHeight: 44, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 10 },
  resourceTitle: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
  resourceLocation: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  description: { fontSize: 14, lineHeight: 20 },
  website: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  websiteText: { fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.82 },
});
