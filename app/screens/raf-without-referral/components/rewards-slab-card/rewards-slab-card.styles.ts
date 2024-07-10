import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  DownArrowStyle: {
    alignSelf: 'center',
    marginVertical: 8,
  } as ImageStyle,

  Container: {
    width: Device.windowWidth - 48,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 12,
    backgroundColor: colors.palette.white,
    borderRadius: 100,
  } as ViewStyle,

  RewardIcon: {
    height: Device.windowWidth * 0.11,
    width: Device.windowWidth * 0.11,
    marginLeft: 12,
  } as ImageStyle,

  FriendsContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  LimitContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: 12,
  } as ViewStyle,

  LowerLimit: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 36,
  } as TextStyle,

  UpperLimit: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 36,
  } as TextStyle,

  Friends: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 4,
  } as TextStyle,

  RewardContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  RewardAmount: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 36,
  } as TextStyle,

  RewardText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    marginLeft: 4,
  } as TextStyle,
})
