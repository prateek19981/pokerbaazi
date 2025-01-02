import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  CommonBtnContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CommonBtn: {
    height: 36,
    width: 110
  } as ImageStyle,

  AofBtn: {
    height: 44,
    width: 126
  } as ImageStyle,

  ActionText: {
    position: 'absolute',
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 12,
    color: colors.palette.white,
    textAlign: 'center',
    flexWrap: 'wrap',
    width: 100
  } as TextStyle

})
