import { HEADER_HEIGHT } from '@components'
import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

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
  } as ViewStyle,

  BubbleProtectionContainer: {
    width: '100%'
  } as ViewStyle,

  BubbleProtectionText: {
    flex: 1,
    color: colors.palette.grey4D5,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle
})
