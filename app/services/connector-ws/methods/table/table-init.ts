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
  if (!res) return [{ totalPotAmount: null, potAmountList: [], potAmountListRit: null }]
  const potInfo: any = {}
  potInfo.totalPotAmount = res.totalPotAmount
  potInfo.potAmountList = []
  potInfo.potAmountListRit = null
  return { ...potInfo }
}

const gameInitData = response => {
  if (!response) {
    return {
      dealerSeatId: -1,
      whoseTurnSeatId: -1,
      dealerCards: null,
      dealerCardsRit: null,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
      playerNotes: null,
      bigBlind: 0,
      smallBlind: 0,
      maxSize: -1,
    }
  }

  const res: any = {}
  res.tableId = response.roomId
  res.dealerSeatId = util.getDealer(response.spectators.details)
  res.gameId = response.tournamentId
  res.dealerCards = util.getUserCards(response.spectators.dealerCards)
  res.dealerCardsRit = util.getUserCards(response.spectators.dealerCardsRit)
  res.playerNotes = response.players
  res.bigBlind = response.bigBlind
  res.smallBlind = response.smallBlind
  res.maxSize = response.maxPlayers

  if (response.spectators.details) {
    for (const values in Object.values(response.spectators.details)) {
      if (response.spectators.details[values].sb === true) {
        res.smallBlindSeatId = Number(response.spectators.details[values].tableIndex)
      }
      if (response.spectators.details[values].bb === true) {
        res.bigBlindSeatId = Number(response.spectators.details[values].tableIndex)
      }
    }
  } else {
    res.smallBlindSeatId = null
    res.bigBlindSeatId = null
  }
  return res
}

const getRoomSpecs = response => {
  if (!response) return null
  const res: any = {}
  // res.ante = response.ante
  // res.rake = response.rake
  res.maxSize = response.maxPlayers
  res.isAnonymous = response.anonymousTable
  res.ritCheckBox = response.ritCheckBox
  res.playerHandTime = response.playerHandTime
  res.antiBankingTime = response.antiBankingTime
  return { roomSpecs: res }
}

const getThemeEngineObject = response => {
  const res = {}
  params.map(ele => {
    res[ele] = response[ele]
  })
  return { themeEngineDetails: res }
}

const getStaticBackCards = res => {
  if (!res) return []
  const backCards = []
  for (const value in Object.values(res)) {
    if (res[value].status !== 3 && res[value].status !== 2 && res[value].status !== 1) {
      backCards.push(Number(res[value].tableIndex))
    }
  }
  return { seatIndices: backCards, numberOfCards: 2 }
}

const getTableChips = res => {
  if (!res) return []
  const chipsInfo = []
  for (const value in Object.values(res)) {
    if (res[value].betAmount && res[value].betAmount > 0) {
      chipsInfo.push({
        seatId: Number(res[value].tableIndex),
        amount: res[value].betAmount,
      })
    }
  }
  return chipsInfo
}

function extractData(this: TableConnector, response) {
  const gameInitResponse = gameInitData(response)
  const seatInfo = util.getSeatInfo(response.spectators)
  const potInfo = getPotInfo(response.timerResponse)
  const roomSpecs = getRoomSpecs(response)
  const themeEngine = getThemeEngineObject(response.themeEngineObject)
  const tableCards = util.getUserCards(response.spectators.dealerCards)
  const tableChips = getTableChips(response.spectators.details)

  function getCaptions(details) {
    if (!details) return []
    const captionInfo = []
    for (const value in Object.values(details)) {
      captionInfo.push({
        seatId: Number(details[value].tableIndex),
        caption: details[value].userAction === null ? details[value].userFold && 'Fold' : details[value].userAction,
        playerId: details[value].userId,
      })
    }
    return captionInfo
  }

  const userInitialCaption = getCaptions(response.spectators.details)
  // this.emit('initialBadges', userInitialCaption)
  if (response.timerResponse) {
    this.emit('showStaticBackCards', getStaticBackCards(response.spectators.details))
  }
  if (response.spectators.dealerCards) {
    this.emit('staticTableCards', tableCards)
  }
  this.emit('tableChips', tableChips)
  this.emit('roomSpecs', roomSpecs)
  this.emit('themeEngine', themeEngine)
  this.emit('gameInitData', gameInitResponse)
  this.emit('seatInfo', seatInfo)
  this.emit('potInfo', potInfo)
  this.emit('showSpinner', util.timeRemainResponseHandler(response.timerResponse))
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
  extractData.call(this, response.classObj)
}

export default {
  requestMethod: init,
}
