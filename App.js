import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  lightTheme,
  theme as darkTheme,
  wireframeTheme,
} from './src/theme';

import { DetailsScreen } from './src/screens/DetailsScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { SearchScreen } from './src/screens/SearchScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [themeMode, setThemeMode] = useState('dark');
  const themes = {
    dark: darkTheme,
    light: lightTheme,
    wireframe: wireframeTheme,
  };
  const activeTheme = themes[themeMode];
  const nextThemeMode =
    themeMode === 'dark' ? 'light' : themeMode === 'light' ? 'wireframe' : 'dark';

  return (
    <View style={[styles.app, { backgroundColor: activeTheme.background }]}>
      <NavigationContainer>
        <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
        <Stack.Navigator
          initialRouteName="Search"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: activeTheme.background },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Search">
            {(props) => (
              <SearchScreen
                {...props}
                theme={activeTheme}
                themeMode={themeMode}
                onToggleTheme={() => setThemeMode(nextThemeMode)}
              />
            )}
          </Stack.Screen>
          <Stack.Screen name="Results">
            {(props) => <ResultsScreen {...props} theme={activeTheme} />}
          </Stack.Screen>
          <Stack.Screen name="Details">
            {(props) => <DetailsScreen {...props} theme={activeTheme} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
});
