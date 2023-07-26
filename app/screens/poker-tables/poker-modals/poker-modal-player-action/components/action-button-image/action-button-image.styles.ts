import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  SubContainer: {
    width: 110,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonCommon: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 17
  } as TextStyle,

  TableButtonSubtitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 17
  } as TextStyle,
})
