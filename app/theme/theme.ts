import { createContext, useContext } from 'react'
import { colors } from './colors/colors'
import { Text, TextInput } from 'react-native'
import { Device } from '@utils'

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

export const lightBlurType = Device.isIOS ? 'xlight' : 'light'
export const darkBlurType = Device.isIOS ? "extraDark" : "dark"
