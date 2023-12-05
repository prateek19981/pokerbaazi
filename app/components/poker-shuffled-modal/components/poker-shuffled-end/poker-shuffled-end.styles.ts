import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const styles = StyleSheet.create({
  ...commonShuffledStyles,

  DecoratorTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 174,
    height: 210,
    resizeMode: 'contain',
  } as ImageStyle,
  DecoratorBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 174,
    height: 210,
    resizeMode: 'contain',
  } as ImageStyle,

  ContentContainer: { justifyContent: 'center', alignItems: 'center', width: WIDTH } as ViewStyle,
  LineContainer: { alignSelf: 'flex-start', paddingHorizontal: 31 } as ViewStyle,
  DescriptionContainer: {
    width: WIDTH,
    height: 60,
  } as ViewStyle,

  TextWhite: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  TextOrangeBoldBig: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 66,
  } as TextStyle,
  TextOrangeBold: {
    marginTop: 12,
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 35,
  } as TextStyle,
})
