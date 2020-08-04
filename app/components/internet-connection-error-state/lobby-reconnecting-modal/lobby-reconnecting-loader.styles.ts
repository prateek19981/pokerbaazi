import { ViewStyle, TextStyle, ImageStyle } from 'react-native'

export const lobbyReconnectingLoaderStyles = {
  WRAPPER: {
    justifyContent: 'center',
    //  backgroundColor: '#0000007E',
    flex: 1,
  } as ViewStyle,
  ParentView: {
    top: '14%',
    flex: 1,
    position: 'absolute',
    // top: '10%',
    // marginTop: '-10%',
    //  justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    // backgroundColor: 'yellow',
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
    // position: 'absolute',
    width: 72,
    height: 72,
    // paddingTop: 30,
    // paddingLeft: 6,
    // backgroundColor: 'yellow',
    justifyContent: 'center',
    alignItems: 'center',
    // top: -6,
    // left: -6,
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
    //marginBottom: 20,
    color: '#FFFFFF',
    //  backgroundColor: 'red',
    lineHeight: 22,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,
}
