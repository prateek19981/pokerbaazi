import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  StoryDescription: {
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: fonts.regular,
  } as TextStyle,

  LoginTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  LoginButton: {
    width: 100,
  } as ViewStyle,

  LoginButtonContainer: {
    margin: 10,
  } as ViewStyle,

  LoginButtonLoader: {
    height: 16,
  } as ViewStyle,

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  CashierScreenNavigator: {
    margin: 10,
  } as ViewStyle,
})
