import React, { FunctionComponent, createContext, useContext, useEffect, useState } from 'react'
// import { useColorScheme } from 'react-native'
import { colors } from './colors'
import { darkColors } from './colors.dark'
import { useStores } from '../models/root-store/root-store-context'

export interface Theme {
  isDark: boolean
  colors: any
  setScheme: (val: 'dark' | 'light') => void
}

export const ThemeContext = createContext<Theme>({
  isDark: false,
  colors: colors,
  setScheme: () => {},
})

export const CustomThemeProvider: FunctionComponent = (props) => {
  const store = useStores()
  const { darkThemeEnabled } = store.AppStaticConfigStore
  const colorScheme = darkThemeEnabled ? "dark" : "light"
  // const colorScheme = useColorScheme()
  const [isDark, setIsDark] = useState<boolean>(colorScheme === "dark")

  useEffect(() => {
    setIsDark(colorScheme === "dark")
  }, [colorScheme])

  const defaultTheme: Theme = {
    isDark,
    colors: isDark ? darkColors : colors,
    setScheme: (scheme) => setIsDark(scheme === "dark"),
  }

  return (
    <ThemeContext.Provider value={defaultTheme}>
      {props.children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
