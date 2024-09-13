import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { APP_LOGO_RATIO } from '@components'
import { fonts } from '@theme'

const AVATAR_SIZE = Device.horizontalScreenScale(100)
const AVATAR_BG_SIZE = AVATAR_SIZE + Device.horizontalScreenScale(70)

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  UserAvatarBackground: {
    width: AVATAR_BG_SIZE,
    height: AVATAR_BG_SIZE
  } as ImageStyle,

  AvatarRing: {
    width: AVATAR_SIZE + 6,
    height: AVATAR_SIZE + 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (AVATAR_SIZE + 6) / 2,
    position: 'absolute'
  } as ViewStyle,

  UserAvatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE
  } as ImageStyle,

  StatsVersusContainerOuter: {
    backgroundColor: isDark ? colors.sideDrawerBackgroundColorV2 : colors.cardViewBackgroundColor,
    marginTop: 4,
    marginBottom: 20,
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  StatsVersusContainerInner: {
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  VersusAvatarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Device.horizontalScale(8)
  } as ViewStyle,

  VersusDataHeaderColumn: {
    flex: 0.45,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  VersusSkillScoreHeaderColumn: {
    flex: 0.45,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  VersusSkillScoreSelfHeaderColumn: {
    flex: 1
  } as ViewStyle,

  VersusSkillScoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    bottom: Device.horizontalScale(20),
    left: 0,
    right: 0
  } as ViewStyle,

  VersusDataHeaderSelfColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Device.horizontalScale(8)
  } as ViewStyle,

  YouTag: {
    position: 'absolute',
    height: Device.horizontalScale(16),
    width: Device.horizontalScale(25),
    bottom: Device.horizontalScale(-17)
  } as ImageStyle,

  VersusLabelColumnSkillScore: {
    position: 'absolute',
    left: 0,
    right: 0
  } as ViewStyle,

  VersusLabelColumnSkillScoreImageBg: {
    width: Device.horizontalScreenScale(107),
    height: Device.horizontalScreenScale(26),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ImageStyle,

  VersusLabelColumnSkillScoreSingleContainer: {
    position: 'absolute',
    bottom: -8
  } as ImageStyle,

  VersusLabelColumnSkillScoreSingleImageBg: {
    width: Device.horizontalScreenScale(128),
    height: Device.horizontalScreenScale(55),
    paddingTop: Device.horizontalScreenScale(22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  VersusLabel: {
    textAlign: 'center',
    fontSize: 11,
    fontFamily: fonts.semibold,
    color: colors.palette.whiteEA
  } as TextStyle,

  VersusLabelSkillScore: {
    fontSize: 9.5,
    fontFamily: fonts.bold,
    textAlign: 'center',
    color: colors.palette.whiteFF
  } as TextStyle,

  QuestionContainer: {
    marginLeft: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    height: 12,
    width: 12,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  QuestionText: {
    fontSize: 8,
    fontFamily: fonts.medium,
    color: colors.palette.black00
  } as TextStyle,

  VersusValueContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingStart: Device.horizontalScreenScale(8)
  } as ViewStyle,

  VersusValueSelfContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingEnd: Device.horizontalScreenScale(8)
  } as ViewStyle,

  VersusData: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.whiteEA
  } as TextStyle,

  VersusDataPercent: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.whiteEA
  } as TextStyle,

  VersusStatContainer: {
    alignItems: 'center',
    paddingBottom: Device.horizontalScreenScale(8)
  } as ImageStyle,

  UserNameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: Device.horizontalScreenScale(40),
    paddingHorizontal: Device.horizontalScreenScale(16)
  } as ViewStyle,

  VersusImage: {
    height: Device.horizontalScreenScale(40),
    width: Device.horizontalScreenScale(40),
    marginTop: Device.horizontalScreenScale(2)
  } as ImageStyle,

  UserNameText: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.whiteEA
  } as TextStyle,

  UserNameTextSelf: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.whiteEA,
    textAlign: 'right'
  } as TextStyle,

  UserNameTextSelfCenter: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.whiteEA,
    textAlign: 'center'
  } as TextStyle,

  VersusStatItemContainer: {
    flexDirection: 'row',
    width: Device.horizontalScreenScale(304),
    height: Device.horizontalScreenScale(28),
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6
  } as ImageStyle,

  VersusStatsLabelBackground: {
    height: Device.horizontalScreenScale(23),
    width: Device.horizontalScreenScale(105),
    marginBottom: Device.horizontalScreenScale(1),
    marginHorizontal: Device.horizontalScreenScale(4),
    justifyContent: 'center'
  } as ImageStyle,

  VersusStatsLabelBackgroundSVG: {
    position: 'absolute',
    top: 0,
    left: 0
  } as ImageStyle,

  VersusStatsLabel: {
    textAlign: 'center',
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.whiteEA
  } as TextStyle,

  AppLogoContainer: {
    position: 'absolute',
    left: 8,
    top: 8
  } as ViewStyle,

  LogoStyle: {
    width: 80,
    height: 80 / APP_LOGO_RATIO,
    marginRight: 0
  } as ImageStyle,

  ShareContainer: {
    position: 'absolute',
    top: Device.horizontalScreenScale(8),
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DownloadShareIconContainer: {
    marginRight: Device.horizontalScreenScale(8),
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderIcon: {
    height: Device.horizontalScreenScale(24),
    width: Device.horizontalScreenScale(24)
  } as ImageStyle

})
