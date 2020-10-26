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

/**
 *
 * Here status = 0 means no postBlind button, 1 means postBlind button is visible and unchecked and 2 means postBlind button is visible and checked.
 */
const getPostBlindStatus = (response: any) => {
  if (!response) return {}

  let status = 0
  const userId = response.userId
  const userDetails = response.spectators ? response.spectators.details : {}
  const autoPostBB = response.autoPostBB
  const numberOfPlayersPlaying = Object.values(userDetails).length

  for (const user in userDetails) {
    if (userDetails[user].userId === userId) {
      status = userDetails[user].status

      if (status === 1 && autoPostBB === 1) return 2
      else if (!userDetails[user].tableCards && numberOfPlayersPlaying > 2 && autoPostBB === 1) return 2
      else if (status === 1 && (!autoPostBB || autoPostBB === 2)) return 1
      else return 0
    }
  }

  return 0
}

const gameInitData = response => {
  if (!response || !response.spectators || !response.spectators.details) return {}

  const spectators: any = Object.values(response.spectators.details)
  const res: any = {
    id: {
      gameId: response.gameId,
      tableId: response.roomId,
    },
    seatId: response.tableIndex,
    isSeated: response.playerInGame,
    isPlaying: response.playing,
    dealerSeatId: util.getDealerSeatId(response.spectators.details),
    playerNotes: response.players,
    bigBlind: response.bigBlind,
    smallBlind: response.smallBlind,
    numberOfSeats: response.maxPlayers,
  }

  if (response.autoPostBB || response.autoPostBB === 0) { res.postBlindStatus = getPostBlindStatus(response) }

  if (response.spectators.details) {
    for (const users of spectators) {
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
  response &&
    params.forEach(ele => {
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

const getWaitingList = response => {
  if (!response) {
    return {
      waitingListUserIds: [],
      waitingListEnabled: false,
    }
  }
  return {
    waitingListUserIds: response.waitingListUserId,
    waitingListEnabled: response.waitingList,
  }
}

function getInitData(this: TableConnector, response, gameType) {
  if (!response) return true

  const playerState = { seatId: Number(response.tableIndex), status: 0 }

  const ritTableCards = (response.timerResponse && util.splitCardsUtil(response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && util.splitCardsUtil(response.timerResponse.dealerCards)) || []
  const allTableCards = ritTableCards.concat(nonRitTableCards)

  const dealCards = getDealCards(response, gameType)

  this.emit('seatInfo', util.getSeatInfo(response.spectators))
  this.emit('roomSpecs', getRoomSpecs(response, gameType))
  this.emit('themeEngine', getThemeEngineObject(response.themeEngineObject))
  this.emit('gameInitData', gameInitData(response))
  this.emit('potInfo', getPotInfo(response))
  this.emit('totalPotInfo', util.getTotalPotInfo(response))
  response.spectators && this.emit('tableChips', getTableChips(response.spectators.details))
  this.emit('waitListStatus', getWaitingList(response))

  response.timerResponse &&
    response.spectators &&
    this.emit('showStaticBackCards', getStaticBackCards(response.spectators.details, gameType))
  response.spectators && response.spectators.dealerCards && this.emit('staticTableCards', { cards: allTableCards })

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
