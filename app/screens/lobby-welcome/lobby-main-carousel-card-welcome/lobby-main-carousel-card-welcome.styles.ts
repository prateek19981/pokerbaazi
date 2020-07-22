import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../utils/colors'

export const lobbyMainCarouselCardWelcomeStyles = StyleSheet.create({
  ArrowIcon: {
    marginTop: 40,
  },

  GreetingText: {
    fontSize: 12,
    lineHeight: 24,
    color: Color.GREY_4F,
    // fontFamily: 'FiraSans-Light',
  } as TextStyle,

  TipDayText: {
    fontSize: 12,
    lineHeight: 14,
    color: Color.GREY_4F,
    // fontFamily: 'FiraSans-Light',
  } as TextStyle,

  TipText: {
    fontSize: 10,
    lineHeight: 16,
    color: Color.GREY_4F,
    // fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  WelcomeText: {
    fontSize: 19,
    lineHeight: 32,
    color: Color.GREY_4F,
    // fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  WelcomeTextContainer: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Wrapper: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,
})
