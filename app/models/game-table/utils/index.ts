import * as SFSMethods from '../../../services/connector-sfs/methods/sfs-connector-methods'
import * as tableEvents from '../../../utils/animation-events'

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
  initial: { uiEvent: tableEvents.INITIAL_CAPTION },
  stopSpinner: { uiEvent: tableEvents.STOP_SHOW_SPINNER },
  collectTableChips: { uiEvent: tableEvents.COLLECT_CHIPS },
  autoMuckCards: { uiEvent: 'showCardsOnAvatar' },
  tableChips: {
    uiEvent: tableEvents.SHOW_STATIC_CHIPS,
    updateModel: true,
  },
  showStaticBackCards: {
    uiEvent: tableEvents.SHOW_BACK_CARDS,
    updateModel: true,
  },
  resetUserBadge: {
    uiEvent: tableEvents.RESET_USER_ACTION_BADGE,
    updateModel: true,
  },
  resetGameTable: {
    uiEvent: tableEvents.RESET_GAME_TABLE_CONFIG,
    updateModel: true,
    dataHandler: () => ({
      prvTimerName: '',
      timeCounter: -1,
      prvWhoseTurn: '',
    }),
  },
  staticCards: {
    uiEvent: tableEvents.SHOW_STATIC_TABLE_CARDS,
    updateModel: true,
    dataHandler: getDealerCards,
  },
  removeBackCard: {
    uiEvent: tableEvents.REMOVE_BACK_CARDS,
    updateModel: true,
    dataHandler: data => ({ seatId: data.seatId }),
  },
  RoundStopResponse: {
    uiEvent: 'resetGameTable',
  },
  [SFSMethods.ROOM_SPECS]: {
    uiEvent: tableEvents.ROOM_CONFIG,
    updateModel: true,
    dataHandler: data => ({ alreadyOpen: true }),
  },
}
