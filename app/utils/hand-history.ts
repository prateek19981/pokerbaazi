import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '@navigation'
import { Device } from '@utils'
import { colors } from '@theme'
import {
  EDealerChatActionPlayerActionType,
  EDealerChatActionType,
  GameState,
  IDealerChatAction,
  RoundName
} from '@baazi-games/connector-services'
import {
  PokerTableHandHistoryItemModel,
  PokerTableHandHistoryUserAction
} from '../screens/poker-tables/poker-table-main/poker-table-main-state.props'

export const handHistoryTabOptions = (colors, isDark) =>
  makeTopTabBarScreenOptions(colors, isDark, true, 3, TAB_BAR_DEFAULT_HEIGHT, {
    tabBarIndicatorStyle: {
      backgroundColor: colors.palette.blue67,
      height: 2,
      borderTopStartRadius: 6,
      borderTopEndRadius: 6,
      width: Device.screenWidth / 3 - 10,
      marginLeft: 4
    }
  })

interface ActionColorTheme {
  backgroundColor: string
  color: string
}

export const getActionColorTheme = (action: string): ActionColorTheme => {
  const newAction = action?.trim().toLowerCase()?.replace(' ', '').replace('_', '') || ''
  switch (newAction) {
    case 'fold':
      return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'bet':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'raise':
      return { backgroundColor: colors.palette.orange15, color: colors.palette.white }
    case 'call':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'check':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'allin':
      return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'sb':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'bb':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'straddle':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default:
      return { backgroundColor: colors.palette.black46, color: colors.palette.white }
  }
}

export const playerActionText = (action: string): string => {
  const newAction = action?.trim()?.toLowerCase()?.replace(' ', '').replace('_', '')
  switch (newAction) {
    case 'sb':
      return 'SB'
    case 'bb':
      return 'BB'
    case 'call':
      return 'Call'
    case 'fold':
      return 'Fold'
    case 'check':
      return 'Check'
    case 'other':
      return 'Other'
    case 'raise':
      return 'Raise'
    case 'allin':
      return 'All-in'
    case 'postbb':
      return 'Post BB'
    case 'straddle':
      return 'Straddle'
    case 'return':
      return 'Return'
    case 'muck':
      return 'Muck'
    case 'utg1':
      return 'UTG+1'
    case 'btn':
      return 'BTN'
    default:
      return action
  }
}

const dealerChatActionToHHUserAction = (dealerChatAction: IDealerChatAction, foldedUsers: number[]): PokerTableHandHistoryUserAction => ({
  userAction: dealerChatAction.action,
  amount: dealerChatAction.actionAmount,
  username: dealerChatAction.username,
  userPosition: dealerChatAction.playerPosition,
  time: String(dealerChatAction.initTimeStamp),
  isFolded: foldedUsers?.includes(dealerChatAction.userId)
})

const transformDealerChatActionToHHUserAction = (dealerChatActions: IDealerChatAction[], roundNames: string[], foldedUsers: number[]): PokerTableHandHistoryUserAction[] => {
  const result: PokerTableHandHistoryUserAction[] = []
  if (dealerChatActions?.length) {
    const roundActions: PokerTableHandHistoryUserAction[] = dealerChatActions
      .filter((dealerChatAction) =>
        roundNames.includes(dealerChatAction.roundName) && dealerChatAction.type === EDealerChatActionType.PLAYER_ACTION)
      .map((chatAction) => dealerChatActionToHHUserAction(chatAction, foldedUsers))
    if (roundActions?.length) {
      return roundActions
    } else {
      const containsRoundIndex = dealerChatActions.findIndex((gameAction) => roundNames.includes(gameAction.roundName))
      if (containsRoundIndex >= 0) {
        return [{
          userAction: '',
          time: '',
          userPosition: '',
          username: '',
          amount: 0
        }]
      }
    }
  }
  return result
}

const getDealerChatFoldedUsers = (dealerChatActions: IDealerChatAction[]): number[] => {
  const foldedUsers = new Set<number>()
  if (dealerChatActions?.length) {
    dealerChatActions.forEach((chatAction) => {
      if (chatAction.action === EDealerChatActionPlayerActionType.FOLD) {
        foldedUsers.add(chatAction.userId)
      }
    })
  }
  return Array.from(foldedUsers)
}

export const transformGameActionHandHistory = (
  handHistory: PokerTableHandHistoryItemModel[] | undefined,
  gameState: GameState | undefined,
  dealerChatActionEnabled: boolean
): PokerTableHandHistoryItemModel[] => {
  const dealerChatActions: Array<IDealerChatAction> = gameState?.dealerChatActions || []
  if (dealerChatActionEnabled && dealerChatActions?.length) {
    if (handHistory?.length) {
      const currentHandIndex: number = handHistory.findIndex((hand) => hand.isCurrentHand)
      if (currentHandIndex >= 0) {
        handHistory.splice(currentHandIndex, 1)
      }
    }
    const {
      gameSmallBlind = 0.5,
      gameBigBlind = 1,
      openCards = [],
      ngeGameConfig,
      gameBombCurrentHandAnteInBB = 0,
      isTourney = false,
      anteAmount = 0
    } = gameState || {}

    const communityCards = openCards?.length ? [...openCards].splice(0, 5) : []
    const isCurrentHandBombPot = ngeGameConfig?.isCurrentHandBombPot ?? false
    const isDoubleBoard: boolean =
      (ngeGameConfig?.isCurrentHandBombPot && ngeGameConfig?.bombpotInducesDoubleBoard) ||
      (ngeGameConfig?.isDoubleBoard ?? false)
    const communityCardsDoubleBoard = isDoubleBoard && openCards?.length > 5 ? [...openCards].splice(5, 5) : []
    const communityCardsRIT = !isDoubleBoard && openCards?.length > 5 ? [...openCards].splice(5, 5) : []
    const communityCardsThirdBoard = !isDoubleBoard && openCards?.length > 10 ? [...openCards].splice(10, 5) : []
    const ante = isTourney
      ? anteAmount / gameBigBlind
      : isCurrentHandBombPot
        ? (gameBombCurrentHandAnteInBB)
        : anteAmount / gameBigBlind

    const foldedUsers = getDealerChatFoldedUsers(dealerChatActions)

    const currentHand: PokerTableHandHistoryItemModel = {
      handId: dealerChatActions[0].handId,
      numberOfPlayers: 0,
      hasRit: !isDoubleBoard && openCards?.length > 5,
      hasRit2: !isDoubleBoard && openCards?.length > 10,
      numberOfHoleCards: 2,
      communityCards,
      communityCardsRIT,
      communityCardsDoubleBoard,
      communityCardsThirdBoard,
      playerDetails: [],
      roundDetails: {
        preFlop: transformDealerChatActionToHHUserAction(dealerChatActions, [RoundName.Ante, RoundName.Preflop], foldedUsers),
        flop: transformDealerChatActionToHHUserAction(dealerChatActions, [RoundName.Flop], foldedUsers),
        turn: transformDealerChatActionToHHUserAction(dealerChatActions, [RoundName.Turn], foldedUsers),
        river: transformDealerChatActionToHHUserAction(dealerChatActions, [RoundName.River], foldedUsers)
      },
      totalPot: 0,
      bigBlind: gameBigBlind,
      smallBlind: gameSmallBlind,
      ante,
      isBombPot: ngeGameConfig?.isCurrentHandBombPot ?? false,
      isDoubleBoard,
      isCurrentHand: true
    }
    if (handHistory?.length) {
      return [currentHand, ...handHistory]
    } else {
      return [currentHand]
    }
  }
  return handHistory?.length ? handHistory : []
}
