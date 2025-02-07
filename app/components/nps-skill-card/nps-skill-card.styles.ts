import { Device } from '@baazi-games/rn-utils-device'
import { APP_LOGO_RATIO } from '@components'
import { colors as defaultColors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const AVATAR_SIZE = 60
const AVATAR_RING_SIZE = AVATAR_SIZE + 4
const CROWN_WIDTH = 27
const CROWN_HEIGHT = CROWN_WIDTH / 27 * 15

export const AVATAR_GRADIENT_COLORS = [defaultColors.palette.black1616, defaultColors.palette.white, defaultColors.palette.black1616]
export const AVATAR_MEDALS_GRADIENT_COLORS = [defaultColors.palette.yellowB68E, defaultColors.palette.yellowFFD59, defaultColors.palette.yellowB68E]

const HEADER_ROTATE_ANGLE = ((Device.screenWidth - 32) / (360 - 32)) * 11.75

export const SKILL_HEADER_HEIGHT = 194
export const STATS_USERNAME_HEIGHT = 46
export const STATS_ITEM_MARGIN_TOP = -60
const SKILL_BOARD_HEIGHT = 16
const SKILL_BOARD_MARGIN_TOP = 16

const AVATAR_PADDING_TOP = 28
const AVATAR_PADDING_TOP_NPS = 14

const RANK_WIDTH = 104
const RANK_HEIGHT = RANK_WIDTH * 18 / 101

export const makeStyles = (isNPS: boolean, colors: any, isDark: boolean) => StyleSheet.create({
  AvatarRingContainer: {
    alignItems: 'center'
  } as ViewStyle,

  AvatarRing: {
    width: AVATAR_RING_SIZE,
    height: AVATAR_RING_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: AVATAR_RING_SIZE / 2
  } as ViewStyle,

  AvatarMedalsContainer: {
    marginTop: -4,
    width: 121,
    height: 29,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8
  } as ViewStyle,

  AvatarMedalsInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 120,
    height: 28,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.black00,
    borderRadius: 8,
    borderWidth: 0.5
  } as ViewStyle,

  AvatarMedal: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AvatarMedalImage: {
    width: 16,
    height: 16,
  } as ImageStyle,

  AvatarMedalValue: {
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.regular
  } as ViewStyle,

  UserAvatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE
  } as ImageStyle,

  Crown: {
    position: 'absolute',
    top: -CROWN_HEIGHT + 2,
    left: (AVATAR_RING_SIZE - CROWN_WIDTH) / 2,
    width: CROWN_WIDTH,
    height: CROWN_HEIGHT
  } as ImageStyle,

  SkillScoreContainer: {
    marginTop: -12,
    width: AVATAR_RING_SIZE
  } as ViewStyle,

  SkillScoreTextContainer: {
    paddingHorizontal: 2,
    paddingVertical: 2
  } as ViewStyle,

  StatsVersusContainerOuter: {
    backgroundColor: isDark ? colors.palette.blue1519 : colors.palette.blueF4,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  StatsDownloading: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999
  } as ViewStyle,

  StatsDownloadingInner: {
    flex: 1,
    width: '100%',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.blue1F2 : colors.palette.white
  } as ViewStyle,

  StatsVersusContainerInner: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: isDark ? colors.palette.blue1519 : colors.palette.blueF4
  } as ViewStyle,

  VersusAvatarContainer: {
    paddingTop: isNPS ? AVATAR_PADDING_TOP_NPS : AVATAR_PADDING_TOP,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: SKILL_HEADER_HEIGHT,
    paddingBottom: -STATS_ITEM_MARGIN_TOP
  } as ImageStyle,

  VersusAvatarContainerSelf: {
    justifyContent: 'center'
  } as ImageStyle,

  HeaderLabelContainer: {
    marginTop: -STATS_ITEM_MARGIN_TOP - (isNPS ? AVATAR_PADDING_TOP_NPS : AVATAR_PADDING_TOP),
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderDivider: {
    position: 'absolute',
    height: SKILL_HEADER_HEIGHT + Device.horizontalScreenScale(6) * 2,
    width: 4,
    marginTop: -Device.horizontalScreenScale(6),
    transform: [{ rotate: `${HEADER_ROTATE_ANGLE}deg` }],
    backgroundColor: isDark ? colors.palette.blue1519 : colors.palette.blueF4
  } as ViewStyle,

  VersusDataHeaderColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  RankContainer: {
    position: 'absolute',
    top: -42,
    justifyContent: 'center',
    alignItems: 'center',
    height: RANK_HEIGHT,
    width: RANK_WIDTH,
    marginBottom: 24,
    flexDirection: 'row'
  } as ImageStyle,

  RankTextLabel: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.grayBE
  } as TextStyle,

  RankText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  VersusStatContainer: {
    alignItems: 'center',
    marginHorizontal: 16,
    backgroundColor: isDark ? colors.palette.blue1619 : colors.palette.blueF4,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginTop: STATS_ITEM_MARGIN_TOP
  } as ViewStyle,

  VersusStatContainerTutorial: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: 20
  } as ViewStyle,

  UserNameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: STATS_USERNAME_HEIGHT,
    paddingHorizontal: 16
  } as ViewStyle,

  VersusImage: {
    height: 26,
    width: 26,
    marginTop: 2
  } as ImageStyle,

  UserNameInnerContainer: {
    flex: 1
  } as ViewStyle,

  UserNameInnerContainerExtended: {
    flex: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  } as ViewStyle,

  UserNameSVGLeftArrow: {
    marginRight: 16
  } as ImageStyle,

  UserNameSVGRightArrow: {
    marginLeft: 16
  } as ImageStyle,

  UserNameText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.greyD3D : colors.palette.black212
  } as TextStyle,

  UserNameTextSelf: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.greyD3D : colors.palette.black212,
    textAlign: 'right'
  } as TextStyle,

  UserNameTextSelfCenter: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.greyD3D : colors.palette.black212,
    textAlign: 'center'
  } as TextStyle,

  LocationText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.grey646 : colors.palette.gre7A7,
    marginTop: 2
  } as TextStyle,

  LocationTextSelf: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.grey646 : colors.palette.gre7A7,
    marginTop: 2,
    textAlign: 'right'
  } as TextStyle,

  LocationTextSelfCenter: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.grey646 : colors.palette.gre7A7,
    marginTop: 2,
    textAlign: 'center'
  } as TextStyle,

  VersusStatsLabelBackgroundSVG: {
    position: 'absolute',
    top: 0,
    left: 0
  } as ImageStyle,

  AppLogoTopContainer: {
    height: 200
  } as ViewStyle,

  AppLogoContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12
  } as ViewStyle,

  LogoStyle: {
    width: 80,
    height: 80 / APP_LOGO_RATIO,
    marginRight: 0
  } as ImageStyle,

  ShareContainer: {
    position: 'absolute',
    top: 16,
    right: 6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DownloadShareIconContainer: {
    marginRight: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DownloadIconContainer: {
    marginTop: 4
  } as ViewStyle,

  HeaderIcon: {
    height: 26,
    width: 26
  } as ImageStyle,

  FooterContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginHorizontal: 16,
    height: SKILL_BOARD_HEIGHT,
    marginTop: SKILL_BOARD_MARGIN_TOP
  } as ViewStyle,

  SkillScoreBoardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SkillScoreBoardText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: isDark ? colors.palette.greyD3D : colors.palette.blue04
  } as TextStyle,

  Parallelogram: {
    top: -30,
    width: 54,
    height: 40
  } as ViewStyle,

  ParallelogramInner: {
    position: 'absolute',
    left: 0,
    top: 0,
    backgroundColor: isDark ? colors.palette.blue1519 : colors.palette.white,
    width: 54,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ParallelogramRight: {
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 40,
    borderBottomColor: isDark ? colors.palette.blue1519 : colors.palette.white,
    top: 0,
    left: -8,
    position: 'absolute'
  } as ViewStyle,

  ParallelogramLeft: {
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 40,
    borderBottomColor: isDark ? colors.palette.blue1519 : colors.palette.white,
    top: 0,
    right: -8,
    position: 'absolute'
  } as ViewStyle,

  SkillText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: isDark ? colors.palette.greyD3D : colors.palette.blue04
  } as TextStyle,

  ScoreTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3
  } as ViewStyle,

  ScoreText: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    marginRight: 3,
    color: isDark ? colors.palette.greyD3D : colors.palette.blue04
  } as TextStyle,

  SkillScoreContainerSelf: {
    position: 'absolute',
    top: 8,
    left: 10,
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  SkillScoreContainerSelfText: {
    textAlign: 'left',
    marginRight: 6,
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle
})
