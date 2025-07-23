import { colors, fonts } from '@theme'
import { ImageStyle, Platform, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  CommonBtnContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NewCommonButtonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NewCommonButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green4E,
    borderRadius: 100,
    paddingHorizontal: 8,
    height: 36,
    width: '100%'
  } as ViewStyle,

  NewCommonButtonShadow: {
    position: 'absolute',
    backgroundColor: colors.palette.green07,
    top: 3
  } as ViewStyle,

  CommonBtn: {
    height: 40,
    width: 110
  } as ImageStyle,

  AofBtn: {
    height: 44,
    width: 126
  } as ImageStyle,

  NewActionText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.white,
    textAlign: 'center',
    flexWrap: 'wrap'
  } as TextStyle,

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
