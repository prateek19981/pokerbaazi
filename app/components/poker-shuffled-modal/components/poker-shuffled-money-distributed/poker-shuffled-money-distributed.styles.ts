import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const gradeintColors = [colors.palette.goldCA9, colors.palette.goldF2]
export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  TitleContainer: { height: 70 } as ViewStyle,
  SubTitleContainer: { height: 80, marginTop: 15 } as ViewStyle,
  GradientContainer: { marginTop: 0 } as ViewStyle,
  GradientContainerRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'center' } as ViewStyle,

  DescriptionContainer: { width: 2 * WIDTH, alignSelf: 'flex-start', flexDirection: 'row' } as ViewStyle,
  MoreContainer: { height: 80, alignItems: 'center' } as ViewStyle,
  TextWhiteBold27: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    color: colors.palette.white,
    fontSize: 27,
  } as TextStyle,
  TextWhiteRegular30: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 30,
  } as TextStyle,
  GradientBold109: {
    // backgroundColor:'yellow',
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 75,
    lineHeight: 84,
  } as TextStyle,
  GradientBold29: {
    // backgroundColor:'yellow',
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 29,
    lineHeight: 29,
  } as TextStyle,
  TextRegular29: {
    color: colors.palette.white,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontFamily: fonts.regular,
    fontSize: 29,
    lineHeight: 29,
  } as TextStyle,
})
