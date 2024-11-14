import { createContext, useContext } from 'react'
import { colors } from './colors/colors'
import { Device } from '@utils'

interface ColorPalette {
  [key: string]: string
}
export interface Colors {
  palette: ColorPalette
  [key: string]: string | ColorPalette
}
export interface Theme {
  isDark: boolean
  colors: Colors
}

export const ThemeContext = createContext<Theme>({
  isDark: false,
  colors
})

export const useTheme = () => useContext(ThemeContext)

export const lightBlurType = Device.isIOS ? 'xlight' : 'light'
export const darkBlurType = Device.isIOS ? 'extraDark' : 'dark'
