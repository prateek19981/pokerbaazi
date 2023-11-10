import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  NudgeContainer: {
    marginBottom: 6,
  } as ViewStyle,

  LottieView: {
    height: 60,
    width: 60,
  } as ViewStyle,

  TournamentStatusArrow: {
    marginHorizontal: 16,
    borderColor: colors.inverseBlackWhiteColor,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
    height: 8,
    width: 8,
    fontFamily: fonts.regular,
  } as TextStyle,
})
