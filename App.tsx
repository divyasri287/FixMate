import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as StoreProvider } from 'react-redux';
import { store } from './src/store/store';
import { ThemeProvider } from './src/theme';
import LoginScreen from './src/features/auth/login';

function App() {
  return (
    <StoreProvider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <LoginScreen />
        </SafeAreaProvider>
      </ThemeProvider>
    </StoreProvider>
  );
}

export default App;
