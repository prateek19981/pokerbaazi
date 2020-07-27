import { ImageStyle, TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { Color } from '../../utils/colors'

export const lobbyOfcListStyles = StyleSheet.create({
  Wrapper: {
    flex: 1,
    marginTop: 0,
  } as ViewStyle,

  Gradient: {
    height: 18,
    // width: '100%',
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  Content: {
    // backgroundColor:'red'
    flexDirection: 'row',
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 1,
    left: 16,
    opacity: 0.9,
  } as ImageStyle,

  ContentValue: {
    paddingVertical: 5,
    paddingLeft: 45,
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_52,
  } as TextStyle,
})
