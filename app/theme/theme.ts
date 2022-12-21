import { createContext, useContext } from 'react'
import { colors } from './colors'

export interface Theme {
  isDark: boolean
  colors: any
}

export const ThemeContext = createContext<Theme>({
  isDark: false,
  colors,
})

export const useTheme = () => useContext(ThemeContext)
