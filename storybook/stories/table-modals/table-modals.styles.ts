import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Table: {
    paddingTop: 20,
    alignItems: 'center',
    flex: 1,
  },

  MarkupContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    paddingHorizontal: 10,
  },

  MarkupButton: {
    width: 150,
    marginVertical: 5,
  },

  StoryDescription: {
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: fonts.regular,
  } as TextStyle,

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 11,
  } as ViewStyle,

  LoginButton: {
    margin: 1,
    width: 100,
  } as ViewStyle,

  LoginTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  } as TextStyle,

  LoginButtonContainer: {
    width: 100,
  } as ViewStyle,

  JoinTableContainer: {
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: 40,
  } as ViewStyle,

  JoinTableLabel: {
    textAlign: 'center',
    paddingVertical: 15,
  } as TextStyle,

  PlayerButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  } as ViewStyle,

  PlayerButton: {
    width: 120,
    marginVertical: 5,
    marginLeft: 5,
  } as ViewStyle,

  LogoutButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    marginLeft: 5,
  } as ViewStyle,

  LogoutButton: {
    width: 120,
    backgroundColor: colors.error,
  } as ViewStyle,

  PlayerLoader: {
    height: 16,
  } as ViewStyle,

  ActivityIndicatorContainer: {
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  PlayerActionButtonContainer: {
    position: 'absolute',
    top: 0,
    height: Device.windowHeight - Device.tabBarHeight - Device.statusBarHeight,
    left: 0,
    right: 0,
  },

  ModalsContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  }
})
