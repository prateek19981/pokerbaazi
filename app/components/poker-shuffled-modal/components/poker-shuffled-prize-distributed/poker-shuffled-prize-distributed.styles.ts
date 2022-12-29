import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: colors.palette.blue36B,
  } as ViewStyle,

  BackgroundImage: {
    width: Device.screenWidth,
    height: 254
  } as ImageStyle,

  CenterView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.redE55,
    zIndex: 1,
  } as ViewStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    marginHorizontal: 40
  } as ViewStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 20,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.blue36B,
    fontSize: 30,
    textAlign: 'center'
  } as TextStyle,

})
