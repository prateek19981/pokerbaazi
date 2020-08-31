import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    height: 150,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  } as ViewStyle,

  Badge: {
    height: 20,
    position: 'absolute',
    top: -8,
    right: -2,
  } as ViewStyle,

  SessionId: {
    fontFamily: Device.isAndroid ? 'monospace' : 'Courier',
    fontSize: 14,
    marginVertical: 30,
    paddingHorizontal: 8,
  } as TextStyle,

  BadgeText: {
    fontFamily: fonts.regular,
    fontSize: 12,
  } as TextStyle,

  LogoutButton: {
    backgroundColor: colors.error,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  } as TextStyle,

  InputContainerStyle: {
    borderColor: colors.error,
  } as ViewStyle,

  UseCase: {
    paddingHorizontal: 10,
  } as ViewStyle,

  CheckSession: {
    width: '100%',
  },
  CheckSessionContainer: {
    alignItems: 'center',
  } as ViewStyle,

  SessionIdContainer: {
    borderWidth: 1,
    marginVertical: 15,
  } as ViewStyle,

  StoryDescription: {
    flex: 1,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: fonts.regular,
  } as TextStyle,

  AuthButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
  } as ViewStyle,

  LoginContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 150,
    marginVertical: 20,
  } as ViewStyle,
})
