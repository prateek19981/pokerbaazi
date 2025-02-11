import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../../constants'

const BadgeSize = 20
const BadgeMarginLeft = 6
const AllInBadgeHeight = 22

export const styles = StyleSheet.create({
  UserContainer: {
    paddingTop: AllInBadgeHeight / 2
  } as ViewStyle,

  UserInfoContainerParent: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  AllInClubContainer: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    height: AllInBadgeHeight
  } as ViewStyle,

  AllInClubBackground: {
    position: 'absolute',
    height: AllInBadgeHeight,
    width: AllInBadgeHeight * 18,
    resizeMode: 'contain'
  } as ImageStyle,

  AllInClubIcon: {
    height: 24,
    width: 20,
    marginRight: -4
  } as ImageStyle,

  AllInClubText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textTransform: 'uppercase'
  } as TextStyle,

  Container: {
    marginHorizontal: 16,
    marginVertical: 12,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  UserAvatarInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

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
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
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
    fontSize: 12
  } as TextStyle,

  StakeInBBText: {
    marginLeft: 4,
    fontSize: 12,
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
    marginLeft: 12,
    height: '100%'
  } as ViewStyle,

  UserStateContainer: {
    flexDirection: 'row',
    flex: 1
  } as ViewStyle,

  CrownRing: {
    position: 'absolute',
    width: 70,
    height: 70,
    zIndex: 3
  } as ImageStyle,

  PowerUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    borderWidth: 0.5,
    height: 16,
    borderColor: colors.palette.grey03,
    borderRadius: 16,
    marginTop: 6
  } as ViewStyle,

  PowerUpIcon: {
    height: 12,
    width: 12
  } as ImageStyle,

  PowerUpText: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle

})
