import { GAME_LIST_TYPE, STAKE_GROUPS } from '@constants'
import { GameState } from '@services'

export const getGameListType = (gameState?: GameState): GAME_LIST_TYPE => {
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

export const getStakeType = (stake: string) => {
  switch (stake) {
    case '0.5/1':
    case '1/2':
      return STAKE_GROUPS.NANO
    case '2/5':
    case '5/10':
      return STAKE_GROUPS.MICRO
    case '10/25':
    case '25/50':
      return STAKE_GROUPS.LOW
    case '50/100':
    case '100/200':
      return STAKE_GROUPS.MID
    case '250/500':
      return STAKE_GROUPS.HIGH
    case '500/1000':
    case '500/1k':
    case '1000/2000':
    case '1k/2k':
      return STAKE_GROUPS.VIP
    default:
      return ''
  }
}
