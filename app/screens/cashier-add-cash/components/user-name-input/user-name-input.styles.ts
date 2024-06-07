import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Form: {
    borderRadius: 6,
    marginHorizontal: 16,
    marginTop: 25,
    paddingTop: 16
  } as ViewStyle,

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
})
