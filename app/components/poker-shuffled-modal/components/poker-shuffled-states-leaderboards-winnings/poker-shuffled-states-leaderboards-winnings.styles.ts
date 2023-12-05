import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const gradientColors = [colors.palette.chalk9B9, colors.palette.chalkDBD]

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  LottieContianer: {
    width: 180,
    height: 213,
  },
  Margin30: {
    marginTop: 30
  }as ViewStyle,
  DescriptionContainer: {
    height: 30,
  } as ViewStyle,
  StateText: {
    marginTop: 10,
    color: colors.palette.orangeE5,
    fontSize: 33,
    fontFamily: fonts.bold,
  } as TextStyle,
})
