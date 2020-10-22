import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

const params = [
  'soundType',
  'backGroundType',
  'tableType',
  'backCardType',
  'frontCardType',
  'showBBDetails',
  'showHandStrength',
  'showTableSwitching',
  'seatPreference',
  'autoMuck',
  'updatePlayerNotes',
]

const getPotInfo = res => {
  if (!res) return {}

  const nonRitPots = res.potBetOrder ? Object.values(res.potBetOrder) : []
  const ritPots = res.potBetOrderRit ? Object.values(res.potBetOrderRit) : []

  return { isInitial: true, potAmountList: [...nonRitPots, ...ritPots] }
}

const getNumberOfCards = (gameType: number) => {
  switch (gameType) {
    case 1:
      return 2
    case 2:
      return 4
    default:
      return 5
  }
}

const gameInitData = response => {
  if (!response || !response.spectators || !response.spectators.details) return {}

  const spectators: any = Object.values(response.spectators.details)
  const res: any = {
    tableId: response.roomId,
    seatId: response.tableIndex,
    isSeated: response.playerInGame,
    isPlaying: response.playing,
    dealerSeatId: util.getDealerSeatId(response.spectators.details),
    gameId: response.gameId,
    playerNotes: response.players,
    bigBlind: response.bigBlind,
    smallBlind: response.smallBlind,
    numberOfSeats: response.maxPlayers,
    // postBlindStatus: response.playing ? 0 : response.autoPostBB
    postBlindStatus: response.playing ? 0 : response.autoPostBB
  }

  if (response.spectators.details) {
    for (const users of spectators) {
      // Big blind seatId and small blind seatId
      if (users.sb) res.smallBlindSeatId = +users.tableIndex
      if (users.bb) res.bigBlindSeatId = +users.tableIndex
    }
  } else {
    res.smallBlindSeatId = null
    res.bigBlindSeatId = null
  }

  if (response.playing && response.playerCards) res.userCards = util.splitCardsUtil(response.playerCards)

  return res
}

const getRoomSpecs = (response, gameType) => {
  if (!response) return {}
  // res.ante = response.ante
  // res.rake = response.rake
  return {
    roomSpecs: {
      numberOfSeats: response.maxPlayers,
      isAnonymous: response.anonymousTable,
      ritCheckBox: response.ritCheckBox,
      playerHandTime: response.playerHandTime,
      antiBankingTime: response.antiBankingTime,
      numberOfCards: getNumberOfCards(gameType),
    },
  }
}

const getThemeEngineObject = response => {
  const res = {}
  params.map(ele => {
    res[ele] = response[ele]
  })
  return { themeEngineDetails: res }
}

const getStaticBackCards = (res, gameType) => {
  if (!res) return {}

  const backCards = []
  for (const value in Object.values(res)) {
    const user = res[value]
    if (Number(user.status) === 0 && !user.userFold && !user.isSitOut) {
      backCards.push(Number(res[value].tableIndex))
    }
  }
  return { seatIndices: backCards, numberOfCards: getNumberOfCards(gameType) }
}

const getTableChips = res => {
  if (!res) return []

  const chipsInfo: any = []
  Object.keys(res).forEach(key => {
    if (+res[key].betAmount) {
      chipsInfo[key] = {
        seatId: +res[key].tableIndex,
        amount: +res[key].betAmount,
      }
    }
  })
  return chipsInfo
}

const getDealCards = (res, gameType) => {
  const dealCards = {
    isInitial: true,
    userCards: [],
    currentUserSeatId: -1,
    numberOfCards: 0,
    seatIndices: [],
  }

  if (res) {
    dealCards.userCards = util.splitCardsUtil(res.playerCards)
    dealCards.currentUserSeatId = res.tableIndex
    dealCards.numberOfCards = getNumberOfCards(gameType)

    if (res.spectators && res.spectators.details) {
      Object.values(res.spectators.details).forEach((user: any) => {
        if (Number(user.status) === 0 && !user.userFold && !user.isSitOut) {
          dealCards.seatIndices.push(Number(user.tableIndex))
        }
      })
    }
  }
  return dealCards
}

function getSitOutDetails(response) {
  return {
    sitOutMap: {
      sitOutAll: !!response.sitOutAll,
      sitOutTourney: !!response.sitOutTourney,
      sitOutNextHand: !!response.sitOutNextHand,
      sitOutNextBB: !!response.sitOutNextBB,
      sitOutCash: !!response.sitOutCash,
    },
  }
}

function getRemainingTime(response) {
  if (!response) return null

  const res: any = {}

  function getUserTurnOptions() {
    const actionList = response.showList
    const showList: any = {}
    showList.callAmount = response.callAmount
    showList.fold = actionList.fold
    showList.check = actionList.check
    if (actionList.raised) {
      showList.raised = { min: actionList.scrollMinVal, max: actionList.scrollMaxVal }
    } else showList.raised = null
    return showList
  }

  function getTimerName() {
    if (response.extraTime) return 'ExtraTime'
    else if (response.disconnectExtraTime) return 'DisconnectedTime'
    else return 'TurnTime'
  }

  res.seatId = response.tableIndex + ''
  res.totalValue = response.totalTimerValue
  res.timerName = getTimerName()
  res.time = response.timeCounter
  if (response.playing) res.userTurnOptions = getUserTurnOptions()

  return res
}

const getWaitingList = (response) => {
  if (!response) {
    return {
      waitingListUserIds: [],
      waitingListEnabled: false
    }
  }
  return {
    waitingListUserIds: response.waitingListUserId,
    waitingListEnabled: response.waitingList,
  }
}

function getInitData(this: TableConnector, response, gameType) {
  if (!response) return true

  const gameInitResponse = gameInitData(response)
  const seatInfo = util.getSeatInfo(response.spectators)
  const potInfo = getPotInfo(response)
  const totalPotInfo = util.getTotalPotInfo(response)
  const roomSpecs = getRoomSpecs(response, gameType)
  const themeEngine = getThemeEngineObject(response.themeEngineObject)
  const playerState = { seatId: Number(response.tableIndex), status: 0 }

  const ritTableCards = (response.timerResponse && util.splitCardsUtil(response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && util.splitCardsUtil(response.timerResponse.dealerCards)) || []
  const allTableCards = ritTableCards.concat(nonRitTableCards)

  const tableChips = getTableChips(response.spectators.details)
  const dealCards = getDealCards(response, gameType)
  const waitListStatus = getWaitingList(response)

  this.emit('seatInfo', seatInfo)
  this.emit('roomSpecs', roomSpecs)
  this.emit('themeEngine', themeEngine)
  this.emit('gameInitData', gameInitResponse)
  this.emit('potInfo', potInfo)
  this.emit('totalPotInfo', totalPotInfo)
  this.emit('tableChips', tableChips)
  this.emit('waitListStatus', waitListStatus)

  response.timerResponse && this.emit('showStaticBackCards', getStaticBackCards(response.spectators.details, gameType))
  response.spectators.dealerCards && this.emit('staticTableCards', { cards: allTableCards })

  dealCards.seatIndices.length && this.emit('dealCards', dealCards)

  response.playerInGame && this.emit('playerStateChange', playerState)
  response.timerResponse && this.emit('showSpinner', getRemainingTime(response.timerResponse))

  response.sitOutCheckBox && this.emit('sitOutDetails', getSitOutDetails(response.sitOutCheckBox))
  return true
}

async function init(this: TableConnector, roomId, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'InitRequest',
    classObj: {
      messageId: -1,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  getInitData.call(this, response.classObj, gameType)
}

export default {
  requestMethod: init,
}
