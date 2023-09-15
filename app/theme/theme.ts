import { createContext, useContext } from 'react'
import { colors } from './colors/colors'
import { Text, TextInput } from 'react-native'

export const initTheme = () => {
  Text['defaultProps'] = Text['defaultProps'] || {}
  Text['defaultProps'].allowFontScaling = false
  TextInput['defaultProps'] = Text['defaultProps'] || {}
  TextInput['defaultProps'].allowFontScaling = false
}

export interface Theme {
  isDark: boolean
  colors: any
}

export const ThemeContext = createContext<Theme>({
  isDark: false,
  colors,
})

export const useTheme = () => useContext(ThemeContext)
