import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const gradientColors = [colors.palette.blue02, colors.palette.blue204]
export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  CardAndChips: {
    height: 187,
    width: 232,
    marginBottom: 15
  },
  DescriptionGap: {
    marginTop: 10
  } as ViewStyle,
  DescriptionBlue: {
    textAlign: 'center',
    fontSize: 22,
    fontFamily: fonts.medium,
    color: colors.palette.blue02,
  } as TextStyle,
  GradientContainer: {
  } as ViewStyle
})
