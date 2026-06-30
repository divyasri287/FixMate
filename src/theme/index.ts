import React, { ReactNode, createContext, useContext } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { darkTheme, lightTheme, Theme } from './themes';

const ThemeContext = createContext<Theme>(lightTheme);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(StatusBar, {
      barStyle: colorScheme === 'dark' ? 'light-content' : 'dark-content',
    }),
    React.createElement(ThemeContext.Provider, { value: theme }, children),
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
