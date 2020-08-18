import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  HeaderRight: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  } as ViewStyle,

  ListHeader: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ListHeaderTitle: {
    fontSize: 14,
    padding: 15,
    color: colors.palette.blue,
    fontFamily: fonts.regular,
  } as TextStyle,

  LoginButton: {
    margin: 1,
    width: 100,
  } as ViewStyle,

  LoginTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  } as TextStyle,

  LabelNavigator: {
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  LoginButtonContainer: {
    width: 100,
  } as ViewStyle,

  ListItemSubtitle: {
    fontSize: 12,
    fontFamily: Device.isAndroid ? 'monospace' : 'Courier',
  } as TextStyle,

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 11,
  } as ViewStyle,

  DisabledButton: {
    opacity: 0.5,
  } as ViewStyle,

  HeaderButtons: {
    paddingHorizontal: 4,
  } as ViewStyle,

  ListItemTitle: {
    color: colors.palette.blue,
    fontSize: 12,
    marginBottom: 4,
    fontFamily: Device.isAndroid ? 'monospace' : 'Courier',
  } as TextStyle,

  StoryDescription: {
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: fonts.regular,
  } as TextStyle,
})
