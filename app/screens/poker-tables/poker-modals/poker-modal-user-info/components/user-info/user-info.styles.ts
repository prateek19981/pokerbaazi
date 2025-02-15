import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const BadgeSize = 20
const BadgeMarginLeft = 6

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  UserAvatarInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TooltipContainer: {
    width: 'auto'
  } as ViewStyle,

  ShuffledText: {
    color: colors.palette.gold6F,
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,

  LocationDeviceContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    flex: 1
  } as ViewStyle,

  AvatarContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PlayerIconStyle: {
    width: 50,
    height: 50,
    zIndex: 3
  } as ImageStyle,

  AvatarRingContainer: {
    position: 'absolute',
    zIndex: 4,
    bottom: 0
  } as ViewStyle,

  AvatarRing: {
    width: 60,
    height: 60
  } as ImageStyle,

  EditAvatarContainer: {
    position: 'absolute',
    zIndex: 4,
    top: 0,
    right: 0
  } as ViewStyle,

  EditAvatar: {
    width: 18,
    height: 18
  } as ImageStyle,

  UserInfoContainer: {
    marginLeft: 6,
    justifyContent: 'center'
  } as ViewStyle,

  StakesContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 2
  } as ViewStyle,

  UsernameContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserDetailText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as TextStyle,

  UserLocationText: {
    fontSize: 11.5
  } as TextStyle,

  RunMeterImageContainer: {
    height: BadgeSize
  } as ViewStyle,

  BadgeImage: {
    width: BadgeSize,
    height: BadgeSize,
    marginLeft: BadgeMarginLeft
  },

  StakeText: {
    color: colors.palette.yellow08,
    fontSize: 14
  } as TextStyle,

  StakeInBBText: {
    marginLeft: 4,
    fontSize: 14,
    color: colors.palette.blueE3
  } as TextStyle,

  DeviceText: {
    marginTop: 6,
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  SkillScoreOuterContainer: {
    position: 'absolute',
    bottom: -4,
    zIndex: 4,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SkillScoreContainerStyle: {
    borderWidth: 1,
    flex: 1,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SkillScoreTextContainer: {
    paddingVertical: 2,
    paddingHorizontal: 2
  } as TextStyle,

  SkillScoreText: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  UserInfoStatsContainer: {
    flex: 1,
    marginLeft: 12
  } as ViewStyle,

  UserStateContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  CrownRing: {
    position: 'absolute',
    width: 70,
    height: 70,
    zIndex: 3
  } as ImageStyle
})
