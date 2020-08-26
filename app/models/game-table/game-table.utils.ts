import * as TABLE_METHODS from './table-methods'
import * as TABLE_EVENTS from '../animation-events'

export const getNumberOfCards = (gameType: number) => {
  switch (gameType) {
    case 1:
      return 2
    case 2:
      return 4
    default:
      return 5
  }
}

export const getWinnerSeatIndices = (data, seatInfoDataList) => {
  const userInfoMap = new Map()
  seatInfoDataList.forEach(ele => {
    userInfoMap.set(ele.playerId, ele.seatId)
  })
  const res: any = []
  data.winnerDataList.forEach(potWinnerDetails => {
    potWinnerDetails.winnerDetails.winnerList.forEach(user => {
      if (userInfoMap.has(user.playerId)) {
        res.push({
          seatId: userInfoMap.get(user.playerId),
          amount: user.actualWinAmount,
          winnerHandInfo: potWinnerDetails.winnerDetails.winnersHandInfo,
          userCards: user.userBestHand.userCards && user.userBestHand.userCards,
          bestHandCards: user.userBestHand.bestHandCards && user.userBestHand.bestHandCards,
        })
      } else {
        console.info(
          'PlayerId is invalid ',
          user.playerId,
          ' check getWinnerSeatIndices in game-table-model',
          userInfoMap,
          user,
          data,
        )
      }
    })
  })
  return res
}

export const getDealerCards = data => {
  const allCards: any = []
  data.dealerCardsRit && Object.values(data.dealerCardsRit).forEach((cards: any[]) => allCards.push(...cards))
  data.dealerCards && Object.values(data.dealerCards).forEach((cards: any[]) => allCards.push(...cards))
  return { cards: allCards }
}

export const eventsWithAnimation = {
  [TABLE_METHODS.GAME_READY]: { uiEvent: TABLE_EVENTS.START_GAME },
  [TABLE_METHODS.USER_TURN]: { uiEvent: TABLE_EVENTS.SHOW_USER_TURN },
  [TABLE_METHODS.USER_TURN_REMAINING_TIME]: { uiEvent: TABLE_EVENTS.SHOW_SPINNER },
  [TABLE_METHODS.WINNER_INFO]: { uiEvent: TABLE_EVENTS.SHOW_WINNER_INFO },
  [TABLE_METHODS.DEALER_CARDS]: { uiEvent: TABLE_EVENTS.SHOW_DEALER_CARDS },
  [TABLE_METHODS.INITIAL]: { uiEvent: TABLE_EVENTS.SHOW_INITIAL_CAPTION },
  [TABLE_METHODS.STOP_SPINNER]: { uiEvent: TABLE_EVENTS.STOP_SHOW_SPINNER },
  [TABLE_METHODS.COLLECT_TABLE_CHIPS]: { uiEvent: TABLE_EVENTS.COLLECT_CHIPS },
  [TABLE_METHODS.AUTO_MUCK_CARDS]: { uiEvent: TABLE_EVENTS.SHOW_CARDS_ON_AVATAR },
  [TABLE_METHODS.SHOW_ADD_ON_DETAILS]: { uiEvent: TABLE_EVENTS.SHOW_ADD_ON_MODAL },
  [TABLE_METHODS.SHOW_REBUY_DETAILS]: { uiEvent: TABLE_EVENTS.SHOW_REBUY_MODAL },
  [TABLE_METHODS.TABLE_CHIPS]: {
    uiEvent: TABLE_EVENTS.SHOW_STATIC_CHIPS,
    updateModel: true,
  },
  [TABLE_METHODS.SHOW_STATIC_BACK_CARDS]: {
    uiEvent: TABLE_EVENTS.SHOW_BACK_CARDS,
    updateModel: true,
  },
  [TABLE_METHODS.RESET_USER_BADGE]: {
    uiEvent: TABLE_EVENTS.RESET_USER_ACTION_BADGE,
    updateModel: true,
  },
  [TABLE_METHODS.RESET_GAME_TABLE]: {
    uiEvent: TABLE_EVENTS.RESET_GAME_TABLE_CONFIG,
    updateModel: true,
    dataHandler: () => ({
      prvTimerName: '',
      timeCounter: -1,
      prvWhoseTurn: '',
    }),
  },
  [TABLE_METHODS.STATIC_CARDS]: {
    uiEvent: TABLE_EVENTS.SHOW_STATIC_TABLE_CARDS,
    updateModel: true,
    dataHandler: getDealerCards,
  },
  [TABLE_METHODS.REMOVE_BACK_CARD]: {
    uiEvent: TABLE_EVENTS.HIDE_BACK_CARDS,
    updateModel: true,
    dataHandler: data => ({ seatId: data.seatId }),
  },
  [TABLE_METHODS.ROUND_STOP_RESPONSE]: {
    uiEvent: TABLE_EVENTS.RESET_GAME_TABLE,
  },
  [TABLE_METHODS.ROOM_SPECS]: {
    uiEvent: TABLE_EVENTS.ROOM_CONFIG,
    updateModel: true,
    dataHandler: data => ({ alreadyOpen: true }),
  },
  [TABLE_METHODS.TOURNEY_MESSAGE]: {
    uiEvent: TABLE_EVENTS.SHOW_TOURNEY_MESSAGE,
    updateModel: true,
  },
}
