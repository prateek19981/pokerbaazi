import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ContentContainer: {
    marginHorizontal: 18,
    alignItems: 'center',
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
    color: colors.palette.greyA6A,
    textAlign: 'center',
    paddingHorizontal: 18,
  } as TextStyle,

  icon: {
    width: 40,
    height: 37,
    alignSelf: 'center'
  },
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.screenBackgroundColorGuest,
  },
  ProceedButton: { width: '100%' },
  HeaderContainer: { backgroundColor: colors.palette.transparent }
})
