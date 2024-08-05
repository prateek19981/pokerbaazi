import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const DETAILS_OPACITY = 0.4
export const PRIZE_POOL_LOTTIE_SIZE = Device.tableWidth / 1.2
export const WINNER_IMAGE_HEIGHT = 170 * Device.tableScale
export const WINNER_IMAGE_WIDTH = 150 * Device.tableScale
export const RANK_IMAGE_SIZE = 24 * Device.tableScale
export const INITIAL_RANK_SIZE = 19 * Device.tableScale
export const INITIAL_RANK_BACKGROUND_SIZE = 38 * Device.tableScale
export const LEADERBOARD_ICON_HEIGHT = 28 * Device.tableScale
export const LEADERBOARD_ICON_WIDTH = 18 * Device.tableScale
export const HIDDEN_CONTAINER = 25 * Device.tableScale
export const WINNER_SIZE = 120 * Device.tableScale

export const styles = StyleSheet.create({
  PrizePoolContainer: {
    position: 'absolute',
    bottom: Device.tableHeight / 2.8,
    left: Device.tableWidth / 2 - PRIZE_POOL_LOTTIE_SIZE / 2,
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD,
  } as ViewStyle,

  PrizePoolLottie: {
    width: PRIZE_POOL_LOTTIE_SIZE,
    height: PRIZE_POOL_LOTTIE_SIZE
  },

  WinnerBackgroundContainer: {
    position: 'absolute',
    bottom: 0,
    left: Device.tableWidth / 2 - WINNER_IMAGE_WIDTH / 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
  },

  WinnerBackground: {
    width: WINNER_IMAGE_WIDTH,
    height: WINNER_IMAGE_HEIGHT,
    zIndex: 0,
  },

  RankImageContainer: {
    position: 'absolute',
    top: 60 * Device.tableScale,
    left: WINNER_IMAGE_WIDTH / 2 - INITIAL_RANK_SIZE / 2,
    zIndex: 20,
  },

  InitialRankSize: {
    width: INITIAL_RANK_SIZE,
    height: INITIAL_RANK_SIZE
  },

  InitialRankBackgroundSize: {
    width: INITIAL_RANK_BACKGROUND_SIZE,
    height: INITIAL_RANK_BACKGROUND_SIZE
  },

  EmptyCircleContainer: {
    position: 'absolute',
    bottom: 20 * Device.tableScale,
    left: WINNER_IMAGE_WIDTH / 2 - INITIAL_RANK_BACKGROUND_SIZE / 2,
    zIndex: 0
  },

  WinnerTextContainer: {
    position: 'absolute',
    top: 46 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
  },

  WinnerText: {
    fontSize: 7.7 * Device.tableScale,
    color: colors.palette.yellow229,
    textTransform: 'uppercase',
  },

  WinnerSubText: {
    fontSize: 12 * Device.tableScale,
    color: colors.palette.yellowFF6,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },

  HiddenContainer: {
    position: 'absolute',
    top: 3 * Device.tableScale,
    left: WINNER_IMAGE_WIDTH / 2 - HIDDEN_CONTAINER / 2,
    width: HIDDEN_CONTAINER,
    height: HIDDEN_CONTAINER,
    alignItems: 'center',
    overflow: 'hidden',
  },

  LeaderboardIconContainer: {
    position: 'absolute',
    top: HIDDEN_CONTAINER  + 4 * Device.tableScale
  },
  
  LeaderboardIcon: {
    width: LEADERBOARD_ICON_WIDTH,
    height: LEADERBOARD_ICON_HEIGHT
  },

  LottieStyle: {
    position: 'absolute',
    top: 53 * Device.tableScale, 
    width: WINNER_SIZE,
    height: WINNER_SIZE,
    transform: [{ scale: 1.1 }],
    zIndex: 3
  },

  PrizePoolText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.yellowF7,
    fontSize: 16,
    fontWeight: 'bold',
    position: 'absolute',
    bottom: PRIZE_POOL_LOTTIE_SIZE / 2.9,
  }
})

