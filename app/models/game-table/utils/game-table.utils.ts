import * as SFSMethods from '../../../services/connector-sfs/methods/sfs-connector-methods'
import * as TABLE_EVENTS from '../../../utils/animation-events'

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
  data.dealerCardsRit &&
    Object.values(data.dealerCardsRit).forEach((cards: any[]) => allCards.push(...cards))
  data.dealerCards &&
    Object.values(data.dealerCards).forEach((cards: any[]) => allCards.push(...cards))
  return { cards: allCards }
}

export const eventsWithAnimation = {
  [SFSMethods.GAME_READY]: { uiEvent: SFSMethods.GAME_READY },
  [SFSMethods.USER_TURN]: { uiEvent: SFSMethods.USER_TURN },
  [SFSMethods.SEAT]: { uiEvent: SFSMethods.SEAT },
  [SFSMethods.WINNER_INFO]: { uiEvent: SFSMethods.WINNER_INFO },
  [SFSMethods.DEALER_CARDS]: { uiEvent: SFSMethods.DEALER_CARDS },
  [SFSMethods.INITIAL]: { uiEvent: TABLE_EVENTS.INITIAL_CAPTION },
  [SFSMethods.STOP_SPINNER]: { uiEvent: TABLE_EVENTS.STOP_SHOW_SPINNER },
  [SFSMethods.COLLECT_TABLE_CHIPS]: { uiEvent: TABLE_EVENTS.COLLECT_CHIPS },
  [SFSMethods.AUTO_MUCK_CARDS]: { uiEvent: TABLE_EVENTS.SHOW_CARDS_ON_AVATAR },
  [SFSMethods.TABLE_CHIPS]: {
    uiEvent: TABLE_EVENTS.SHOW_STATIC_CHIPS,
    updateModel: true,
  },
  [SFSMethods.SHOW_STATIC_BACK_CARDS]: {
    uiEvent: TABLE_EVENTS.SHOW_BACK_CARDS,
    updateModel: true,
  },
  [SFSMethods.RESET_USER_BADGE]: {
    uiEvent: TABLE_EVENTS.RESET_USER_ACTION_BADGE,
    updateModel: true,
  },
  [SFSMethods.RESET_GAME_TABLE]: {
    uiEvent: TABLE_EVENTS.RESET_GAME_TABLE_CONFIG,
    updateModel: true,
    dataHandler: () => ({
      prvTimerName: '',
      timeCounter: -1,
      prvWhoseTurn: '',
    }),
  },
  [SFSMethods.STATIC_CARDS]: {
    uiEvent: TABLE_EVENTS.SHOW_STATIC_TABLE_CARDS,
    updateModel: true,
    dataHandler: getDealerCards,
  },
  [SFSMethods.REMOVE_BACK_CARD]: {
    uiEvent: TABLE_EVENTS.REMOVE_BACK_CARDS,
    updateModel: true,
    dataHandler: data => ({ seatId: data.seatId }),
  },
  [SFSMethods.ROUND_STOP_RESPONSE]: {
    uiEvent: TABLE_EVENTS.RESET_GAME_TABLE,
  },
  [SFSMethods.ROOM_SPECS]: {
    uiEvent: TABLE_EVENTS.ROOM_CONFIG,
    updateModel: true,
    dataHandler: data => ({ alreadyOpen: true }),
  },
}
