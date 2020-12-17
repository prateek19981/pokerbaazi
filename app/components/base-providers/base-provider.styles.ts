import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  SocialLoginButtonContainer: {
    flex: 1,
    marginHorizontal: 15,
    justifyContent: 'center',
  } as ViewStyle,

  SocialLoginButton: {
    height: 40,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  SocialLoginButtonText: {
    fontSize: 12,
    color: colors.palette.black,
  } as TextStyle,

  SocialLoginButtonIcon: {
    width: 18,
    height: 18,
    marginEnd: 7,
  } as TextStyle,

  LoginButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 13,
  } as ViewStyle,
})
