import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { colors, fonts } from '@theme'
import { TABS_BUTTON_POSITION, TABS_BUTTON_SIZE } from '../../../poker-table-main/poker-table-main.styles'

const RANK_RING_SIZE = 54 * Device.tableScale
const BUTTON_SIDE_MARGIN = 6 * Device.tableScale
export const TABLE_LEADERBOARD_BUTTON_SIZE = 44 * Device.tableScale
export const UP_DOWN_ARROW_HEIGHT = 150 * Device.tableScale
export const LEADERBOARD_ICON_SIZE = 40 * Device.tableScale
export const LEADERBOARD_ICON_POSITION = TABS_BUTTON_POSITION + TABS_BUTTON_SIZE + (11 * Device.tableScale)

export const styles = StyleSheet.create({

  TableLeaderboardButton: {
    height: TABLE_LEADERBOARD_BUTTON_SIZE,
    width: TABLE_LEADERBOARD_BUTTON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: LEADERBOARD_ICON_POSITION,
    right: BUTTON_SIDE_MARGIN,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  CircleProgressContainer: {
    zIndex: 2
  } as ViewStyle,

  NudgeContainer: {
    position: 'absolute',
    right: 28,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    zIndex: 0,
    opacity: 1,
    bottom: 0,
  } as ViewStyle,

  TimeInnerContainer: {
    height: TABLE_LEADERBOARD_BUTTON_SIZE - 2,
    paddingLeft: 12,
    paddingRight: 10,
    marginTop: 10,
    alignSelf: 'stretch',
    borderTopLeftRadius: TABLE_LEADERBOARD_BUTTON_SIZE / 2,
    borderBottomLeftRadius: TABLE_LEADERBOARD_BUTTON_SIZE / 2,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
    justifyContent:'center'
  } as ViewStyle,

  TimeText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 10,
  } as TextStyle,

  TimeTextSecondary: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  } as TextStyle,

  WinnerContainer: {
    position: 'absolute',
    zIndex: 6
  } as ViewStyle,

  WinnerRankText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  } as TextStyle,

  WinnerRankImage: {
    position: 'absolute',
    height: RANK_RING_SIZE,
    width: RANK_RING_SIZE,
    zIndex: 6,
    top: -10,
    right: -5,
  } as ImageStyle,

  LeaderboardContainer: {
    height: TABLE_LEADERBOARD_BUTTON_SIZE - 2,
    width: TABLE_LEADERBOARD_BUTTON_SIZE - 2,
    position: 'absolute',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 4
  } as ViewStyle,

  LeaderboardEmptyContainer: {
    position: 'absolute',
    height: TABLE_LEADERBOARD_BUTTON_SIZE,
    width: TABLE_LEADERBOARD_BUTTON_SIZE,
    zIndex: 1,
    borderRadius: TABS_BUTTON_SIZE / 2,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
  } as ViewStyle,

  LeaderboardGlowingContainer: {
    position: 'absolute',
    zIndex: 3,
    borderRadius: TABLE_LEADERBOARD_BUTTON_SIZE / 1.9,
  } as ViewStyle,

  RankGlowImage: {
    height: TABLE_LEADERBOARD_BUTTON_SIZE,
    width: TABLE_LEADERBOARD_BUTTON_SIZE,
  } as ImageStyle,

  LeaderboardEmptyIcon: {
    height: TABLE_LEADERBOARD_BUTTON_SIZE,
    width: TABLE_LEADERBOARD_BUTTON_SIZE,
  } as ImageStyle,

  StarContainer: {
  } as ViewStyle,

  StarImage: {
    position: 'absolute',
    zIndex: 2,
    height: 20,
    width: 20,
  } as ImageStyle,

  LeaderboardIcon: {
    position: 'absolute',
    bottom: 9 * Device.tableScale,
  } as ViewStyle,

  RankPodium: {
    height: 15,
    width: 20,
  } as ImageStyle,

  RankBackgroundContainer: {
    position: 'absolute',
    top: 27 * Device.tableScale,
    zIndex: 5,
  } as ViewStyle,

  RankBackground: {
    height: 23 * Device.tableScale,
    width: 35 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  RankText: {
    color: colors.palette.white,
    fontSize: 9,
    fontWeight: '600',
    paddingLeft: 2
  } as TextStyle,

  UpwardArrows: {
    position: 'absolute',
    top: UP_DOWN_ARROW_HEIGHT / 4,
    zIndex: 5
  } as ViewStyle,

  DownwardArrows: {
    position: 'absolute',
    top: -UP_DOWN_ARROW_HEIGHT - TABLE_LEADERBOARD_BUTTON_SIZE / 3,
    zIndex: 5
  } as ViewStyle,

  UpDownArrows:{
    height: UP_DOWN_ARROW_HEIGHT,
    width: 25,
  } as ImageStyle,

  UpdatedRank: {
    position: 'absolute',
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: 'bold',
  } as TextStyle,

  OverflowHidden: {
    overflow: 'hidden',
  } as ViewStyle,

})
