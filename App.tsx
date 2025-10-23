/**
 * Skole App - School Search and Login
 * React Native App with TypeScript
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#6B46C1" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
