import { ViewStyle, TextStyle, ImageStyle } from 'react-native'

export const lobbyReconnectingLoaderStyles = {
  WRAPPER: {
    justifyContent: 'center',
    flex: 1,
  } as ViewStyle,
  ParentView: {
    top: '14%',
    flex: 1,
    position: 'absolute',
    alignItems: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  AnimatedParentView: {
    backgroundColor: '#ffffff',
    height: 123,
    width: 114,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  Progress: {
    width: 72,
    height: 72,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LoadingText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,

  logoText: {
    fontSize: 25,
    color: '#FFFFFF',
    lineHeight: 46,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,
  logoSuperscriptText: {
    fontSize: 8,
    color: '#FFFFFF',
    lineHeight: 22,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,
}
