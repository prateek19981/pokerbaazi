import { Device } from '@baazi-games/rn-utils-device'
import { HEADER_HEIGHT } from '@components'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../../screens/poker-tables/poker-modals/constants.ts'

const RANK_WIDTH = 70
const SKILL_SCORE_WIDTH = 78
const SKILL_HEADER_IMAGE_HEIGHT = 118
const SKILL_HEADER_IMAGE_WIDTH = 360
const SKILL_HEADER_RANK_SIZE = 56
const SKILL_HEADER_AVATAR_SIZE = 36
const ITEM_HEIGHT = 68

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: Device.screenWidth,
    alignItems: 'center',
    paddingTop: HEADER_HEIGHT
  } as ViewStyle,

  ContainerModal: {
    paddingTop: 0,
    width: POPUP_WIDTH,
    borderRadius: 16
  } as ViewStyle,

  InnerContainer: {
    width: '100%',
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  HeaderHelperContainer: {
    backgroundColor: colors.palette.black020,
    borderRadius: 100,
    marginVertical: 12,
    height: 20,
    width: 210,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderHelperText: {
    textAlign: 'center',
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.greyD3D
  } as TextStyle,

  Header: {
    width: '100%',
    marginBottom: 8
  } as ViewStyle,

  HeaderImage: {
    width: SKILL_HEADER_IMAGE_WIDTH,
    height: SKILL_HEADER_IMAGE_HEIGHT,
    justifyContent: 'center'
  },

  HeaderContentContainer: {
    // backgroundColor: 'green',
    marginLeft: 100,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HeaderRankImage: {
    height: SKILL_HEADER_RANK_SIZE,
    width: SKILL_HEADER_RANK_SIZE
  },

  HeaderRankAvatar: {
    height: SKILL_HEADER_AVATAR_SIZE,
    width: SKILL_HEADER_AVATAR_SIZE,
    marginLeft: (SKILL_HEADER_RANK_SIZE - SKILL_HEADER_AVATAR_SIZE) / 2,
    marginTop: (SKILL_HEADER_RANK_SIZE - SKILL_HEADER_AVATAR_SIZE) / 2
  } as ImageStyle,

  HeaderUserData: {
    marginLeft: 10,
    paddingVertical: 4
  } as ViewStyle,

  HeaderUsername: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  HeaderLocation: {
    fontSize: 12,
    marginTop: 4,
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB
  } as TextStyle,

  SkillScoreContainerStyle: {
    marginTop: 5,
    borderWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 26
  } as ViewStyle,

  SkillScoreTextContainer: {
    paddingVertical: 2,
    paddingHorizontal: 3
  } as TextStyle,

  SkillScoreText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  Body: {
    backgroundColor: colors.palette.blue2E3,
    width: '100%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    flex: 1
  } as ViewStyle,

  ListContainer: {
    flex: 1,
    backgroundColor: colors.palette.blue122,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  ListContentContainer: {
    paddingTop: 8,
    paddingBottom: ITEM_HEIGHT + (Device.insetBottom || 10) + 4
  } as ViewStyle,

  ListContentContainerModal: {
    paddingBottom: ITEM_HEIGHT + 4
  } as ViewStyle,

  ListHeaderContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    height: 40,
    flexDirection: 'row',
    paddingHorizontal: 16
  } as ViewStyle,

  RankHeaderTextContainer: {
    width: RANK_WIDTH,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProfileHeaderTextContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  SkillScoreHeaderTextContainer: {
    width: SKILL_SCORE_WIDTH,
    alignItems: 'flex-end',
    justifyContent: 'center'
  } as ViewStyle,

  ListHeaderText: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  RankHeaderText: {
    alignItems: 'center'
  } as TextStyle,

  ProfileHeaderText: {
    alignItems: 'center'
  } as TextStyle,

  SkillScoreHeaderText: {
    textAlign: 'right',
    marginRight: 16
  } as TextStyle,

  ListItemContainer: {
    height: ITEM_HEIGHT
  } as ViewStyle,

  ListItemInnerContainer: {
    flex: 1,
    flexDirection: 'row',
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.palette.whiteT04,
    overflow: 'hidden'
  } as ViewStyle,

  RankListContainer: {
    width: RANK_WIDTH,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProfileListContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  Avatar: {
    width: 40,
    height: 40
  } as ViewStyle,

  UsernameLocationContainer: {
    marginLeft: 8,
    flex: 1
  } as ViewStyle,

  UsernameText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyF2
  } as TextStyle,

  LocationText: {
    marginTop: 4,
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.greyA6A
  } as TextStyle,

  SkillScoreListContainer: {
    width: SKILL_SCORE_WIDTH,
    alignItems: 'flex-end',
    justifyContent: 'center'
  },

  TournamentRankImage: {
    height: 32,
    width: 32
  } as ImageStyle,

  RankListText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.greyF2
  } as TextStyle,

  SkillScoreListText: {
    fontSize: 14,
    marginRight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.greyF2
  } as TextStyle,

  StickyContainer: {
    position: 'absolute',
    flex: 1,
    width: '100%',
    left: 0,
    bottom: 0,
    paddingBottom: Device.insetBottom || 10
  } as ViewStyle,

  StickyContainerModal: {
    paddingBottom: 0
  } as ViewStyle
})
