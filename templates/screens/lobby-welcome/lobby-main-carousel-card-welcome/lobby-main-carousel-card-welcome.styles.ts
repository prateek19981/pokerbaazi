import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../../../app/theme'

export const lobbyMainCarouselCardWelcomeStyles = StyleSheet.create({
  ArrowIcon: {
    marginTop: 40,
  },

  GreetingText: {
    fontSize: 12,
    lineHeight: 24,
    color: colors.palette.grey_4F,
  } as TextStyle,

  TipDayText: {
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.grey_4F,
  } as TextStyle,

  TipText: {
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.grey_4F,
    fontWeight: '600',
  } as TextStyle,

  WelcomeText: {
    fontSize: 19,
    lineHeight: 32,
    color: colors.palette.grey_4F,
    fontWeight: '600',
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
