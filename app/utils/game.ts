import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { GAME_LIST_TYPE } from '@constants'
import { GameState } from '../screens/poker-tables/poker-table-main/poker-table-main-state'

export const getGameListType = (gameState: GameState) => {
  if (gameState) {
    if (gameState?.isAllInFold) return GAME_LIST_TYPE.All_IN_OR_FOLD
    else if (gameState?.isPracticeGame) return GAME_LIST_TYPE.PRACTICE_GAME
    else if (gameState?.isPrivateTable) return GAME_LIST_TYPE.PRIVATE_GAME
    else if (gameState?.isZoomGame) return GAME_LIST_TYPE.ZOOM_GAME
    else if (gameState?.isFreeRollTourney) return GAME_LIST_TYPE.FREE_ROLL
    else if (gameState?.isSng) return GAME_LIST_TYPE.SIT_AND_GO
    else if (gameState?.isTourney) return GAME_LIST_TYPE.TOURNAMENT
  }
  return GAME_LIST_TYPE.CASH_GAME
}

export const getFormattedBalance = (balance: number, bigBlind: number, isStackBB: boolean, forceBB = false) => {
  bigBlind = bigBlind || 1

  if (balance) {
    if (bigBlind && (isStackBB || forceBB)) {
      return convertNumberToCommasKLC(balance / bigBlind, false, true, false) + 'BB'
    } else {
      return convertNumberToCommasKLC(balance, false, true, false) + ''
    }
  } else if (forceBB) {
    return bigBlind ? '0BB' : '0'
  }

  return '0'
}
