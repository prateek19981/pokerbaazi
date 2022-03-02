import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  KeyboardView: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    paddingHorizontal: 30,
    marginTop: 32,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  ChangeButton: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
    height: 50,
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  label: {
    marginTop: 32,
    marginBottom: 37,
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    textAlign: 'center',
    paddingHorizontal: 18,
  } as TextStyle,

  icon: {
    alignSelf: 'center'
  },
})
