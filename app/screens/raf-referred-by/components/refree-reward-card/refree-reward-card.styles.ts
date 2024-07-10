import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  RewardsAmountText: {
    fontSize: 20,
    lineHeight: 30,
    color: colors.palette.yellowF7,
    fontFamily: fonts.bold,
  } as TextStyle,

  RewardsBannerText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  } as TextStyle,

  Container: {
    width: Device.windowWidth - 32,
    marginLeft: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.blue04,
    marginTop: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  InfoGraphics: {
    height: 48,
    width: 48,
  } as ImageStyle,

  RewardContainer: {
    marginLeft: 12,
    flex: 1
  } as ViewStyle,

  RewardsTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    lineHeight: 18,
    color: colors.palette.grayBE
  } as TextStyle,

  Button: {
    backgroundColor: colors.palette.blue100,
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 16
  } as ViewStyle,

  ButtonLabel: {
    fontSize: 12,
    lineHeight: 24,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle
})
