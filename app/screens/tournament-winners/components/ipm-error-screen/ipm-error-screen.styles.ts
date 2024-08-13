import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'


export const styles = StyleSheet.create({

  ErrorImage: {
    height: 124,
    width: 124
  } as ImageStyle,

  ErrorDetailStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,

  ErrorInfoStyle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey242
  } as TextStyle,

  ActionText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  ButtonStyle: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
  } as ViewStyle,

})
