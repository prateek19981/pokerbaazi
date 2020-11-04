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
  'seatPreferenceDetails',
  'autoMuck',
  'updatePlayerNotes',
]

const getPotInfo = res => {
  if (!res) return {}

  const nonRitPots = res.potBetOrder ? Object.values(res.potBetOrder) : []
  const ritPots = res.potBetOrderRit ? Object.values(res.potBetOrderRit) : []

  return { isInitial: true, potAmountList: [...nonRitPots, ...ritPots] }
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

const getGameInitData = response => {
  if (!response || !response.spectators || !response.spectators.details) return {}

  const spectators: any = Object.values(response.spectators.details)
  const res: any = {
    id: {
      gameId: response.gameId,
      tableId: response.roomId,
    },
    seatId: response.tableIndex,
    isSeated: response.tableIndex !== -1,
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

const getRoomSpecs = (response) => {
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
      numberOfCards: util.getNumberOfCards(response.gameId),
    },
  }
}

const getThemeEngineObject = response => {
  const res: any = {}

  response && params.forEach(ele => {
    res[ele] = response[ele]
  })

  return { themeEngineDetails: res }
}

const getStaticBackCards = (res, gameId) => {
  if (!res) return {}

  const backCards = []
  for (const value in Object.values(res)) {
    const user = res[value]
    if (Number(user.status) === 0 && !user.userFold && !user.isSitOut) {
      backCards.push(Number(res[value].tableIndex))
    }
  }
  return { seatIndices: backCards, numberOfCards: util.getNumberOfCards(gameId) }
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

const getDealCards = (res) => {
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
    dealCards.numberOfCards = util.getNumberOfCards(res.gameId)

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
    return { waitingListUserIds: [], waitingListEnabled: false }
  }
  return { waitingListUserIds: response.waitingListUserId, waitingListEnabled: response.waitingList }
}

function getInitData(this: TableConnector, response, gameType) {
  if (!response) return {}

  const playerState = { seatId: Number(response.tableIndex), status: 0 }

  const ritTableCards = (response.timerResponse && util.splitCardsUtil(response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && util.splitCardsUtil(response.timerResponse.dealerCards)) || []
  const allTableCards = ritTableCards.concat(nonRitTableCards)

  // All data which contains the current state of game table

  const seatInfo = util.getSeatInfo(response.spectators)
  const roomSpecs = getRoomSpecs(response)
  const themeEngine = getThemeEngineObject(response.themeEngineObject)
  const gameInitData = getGameInitData(response)
  const potInfo = getPotInfo(response)
  const totalPotInfo = util.getTotalPotInfo(response)
  const waitListStatus = getWaitingList(response)

  const tableChips = response.spectators ? getTableChips(response.spectators.details) : null

  const playerStateChange = response.playerInGame ? playerState : null
  const sitOutDetails = response.sitOutCheckBox ? getSitOutDetails(response.sitOutCheckBox) : null

  const dealCardsDetails = getDealCards(response)
  const dealCards = dealCardsDetails.seatIndices.length ? getDealCards(response) : null
  const timerDetails = response.timerResponse ? getRemainingTime(response.timerResponse) : null

  const showStaticBackCards = response.timerResponse && response.spectators ? getStaticBackCards(response.spectators.details, response.gameId) : null
  const staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: allTableCards } : null

  // TODO: Remove below events once integrated with poker-table-view model

  this.emit('seatInfo', seatInfo)
  this.emit('roomSpecs', roomSpecs)
  this.emit('themeEngine', themeEngine)
  this.emit('gameInitData', gameInitData)
  this.emit('potInfo', potInfo)
  this.emit('totalPotInfo', totalPotInfo)
  this.emit('waitListStatus', waitListStatus)

  response.spectators && this.emit('tableChips', tableChips)
  response.timerResponse && response.spectators && this.emit('showStaticBackCards', showStaticBackCards)
  response.spectators && response.spectators.dealerCards && this.emit('staticTableCards', staticTableCards)
  dealCardsDetails.seatIndices.length && this.emit('dealCards', dealCardsDetails)
  response.playerInGame && this.emit('playerStateChange', playerStateChange)
  response.timerResponse && this.emit('showSpinner', timerDetails)
  response.sitOutCheckBox && this.emit('sitOutDetails', sitOutDetails)

  return {
    seatInfo,
    roomSpecs,
    themeEngine,
    gameInitData,
    potInfo,
    totalPotInfo,
    waitListStatus,
    tableChips,
    showStaticBackCards,
    staticTableCards,
    playerStateChange,
    sitOutDetails,
    dealCardsDetails,
    dealCards,
    timerDetails,
  }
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
  return getInitData.call(this, response.classObj, gameType)
}

export default {
  requestMethod: init,
}
