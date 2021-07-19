import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RowVCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  EarnDiamondWinRewardsContainer: {
    paddingTop: 14,
  } as ViewStyle,

  EarnDiamondWinRewardsText1: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blackFF,
  } as TextStyle,

  EarnDiamondWinRewardsGradientContainer: {
    width: 123,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  } as ViewStyle,

  EarnDiamondWinRewardsGradient: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  EarnDiamondWinRewardsText2: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.palette.white,
  } as TextStyle,

  EarnDiamondRewardsCarouselCard: {
    marginVertical: 15,
  } as ViewStyle,

  EarnDiamondRewardsCarouselContainer: {
    marginVertical: 14,
    justifyContent: 'center',
    paddingLeft: 10,
    overflow: 'hidden'
  } as ViewStyle,

})
