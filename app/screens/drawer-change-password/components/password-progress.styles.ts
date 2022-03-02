import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  PasswordStrength: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginLeft: 10
  } as TextStyle,

  PasswordStrengthContainer: {
    marginHorizontal: 10,
    marginTop: 15
  } as ViewStyle,

  PasswordStrengthProgressMeter: {
    marginBottom: 5,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PasswordStrengthStatus: {
    fontSize: 10,
    color: colors.palette.redD5,
    textTransform: 'capitalize',
    flex: 1,
  } as TextStyle,

  PasswordStrengthProgress: {
    flex: 8,
    height: 2,
  } as ViewStyle,

  PasswordStrengthCharactersMeter: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-between'
  } as ViewStyle,

  ContentPasswordHeader: {
    alignSelf: 'center',
    fontSize: 18,
    fontFamily: fonts.regular
  } as TextStyle,

  ContentPasswordSymbol: {
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

})
