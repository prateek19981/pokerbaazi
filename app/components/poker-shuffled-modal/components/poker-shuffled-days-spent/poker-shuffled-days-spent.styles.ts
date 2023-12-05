import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const styles = StyleSheet.create({
  ...commonShuffledStyles,

  TextBlack: {
    color: colors.palette.black00,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 30,
  } as TextStyle,
  TextOrange: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 60,
    marginVertical: -10,
  } as TextStyle,

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  LineContainer: { alignSelf: 'flex-start', paddingHorizontal: 31 } as ViewStyle,
  DescriptionContainer: {
    height: 60,
  } as ViewStyle,
})
