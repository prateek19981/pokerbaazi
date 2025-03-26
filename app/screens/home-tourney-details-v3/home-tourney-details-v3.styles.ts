import { HEADER_HEIGHT } from '@components'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  HeaderContainer: {
    position: 'absolute'
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32
  } as ViewStyle,

  ErrorStyle: {
    marginTop: HEADER_HEIGHT
  } as ViewStyle
})
