import { createContext, useContext } from 'react'
import { colors } from './colors/colors'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export type ColorsType = typeof colors

// Base type for style objects
type NamedStyles<T> = {
  [P in keyof T]: ViewStyle | TextStyle | ImageStyle
}

// Main type utility for creating typed styles
type StylesFromDefinition<T> = {
  [P in keyof T]: T[P]
}

// Type for the makeStyles function
type MakeStylesFunction<T extends NamedStyles<T>> = (color: ColorsType, isDark?: boolean) => StylesFromDefinition<T>

// Helper function to create typed styles
export const createStyleSheet = <T extends NamedStyles<T>>(stylesFn: (colors: ColorsType, isDark?: boolean) => T): MakeStylesFunction<T> =>
  ((color: ColorsType, isDark?: boolean) =>
    StyleSheet.create(stylesFn(color, isDark)) as unknown as StylesFromDefinition<T>) as MakeStylesFunction<T>

export interface Theme {
  isDark: boolean
  colors: ColorsType
}

export const ThemeContext = createContext<Theme>({
  isDark: false,
  colors
})

export const useTheme = (): Theme => useContext(ThemeContext)

export const lightBlurType = Device.isIOS ? 'xlight' : 'light'
export const darkBlurType = Device.isIOS ? 'extraDark' : 'dark'
