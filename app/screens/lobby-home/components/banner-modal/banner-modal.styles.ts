import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Container: {
    justifyContent: 'space-around',
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    height: 300,
    paddingHorizontal: 20,
    // paddingTop:30
  } as ViewStyle,

  Button: {
    borderRadius: 5,
    backgroundColor: colors.palette.blue04,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 30,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.regular,
  } as TextStyle,
})
