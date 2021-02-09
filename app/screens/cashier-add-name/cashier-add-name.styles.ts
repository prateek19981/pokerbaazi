import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  Form: {
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 14,
    paddingTop: 16
  } as ViewStyle,

  PlaceholderStyle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 24
  } as TextStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 20,
  } as TextStyle,

  Button: {
    marginHorizontal: 10,
    marginTop: 18,
    marginBottom: 22,
    backgroundColor: colors.palette.blue67,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
  } as ViewStyle,
})
