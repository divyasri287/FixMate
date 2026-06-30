import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as StoreProvider } from 'react-redux';
import RootNavigator from '../navigation/RootNavigator';
import { store } from '../store/store';
import { ThemeProvider } from '../theme';

function AppContainer() {
  return (
    <StoreProvider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <RootNavigator />
        </SafeAreaProvider>
      </ThemeProvider>
    </StoreProvider>
  );
}

export default AppContainer;
