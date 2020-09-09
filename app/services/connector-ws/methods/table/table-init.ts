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
  if (!response) {
    return {
      dealerSeatId: -1,
      whoseTurnSeatId: -1,
      // dealerCards: null,
      // dealerCardsRit: null,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
      playerNotes: null,
      bigBlind: 0,
      smallBlind: 0,
      numberOfSeats: -1,
    }
  }

  const res: any = {}
  res.tableId = response.roomId
  res.dealerSeatId = util.getDealer(response.spectators.details)
  res.gameId = response.tournamentId
  // res.dealerCards = util.getUserCards(response.spectators.dealerCards)
  // res.dealerCardsRit = util.getUserCards(response.spectators.dealerCardsRit)
  res.playerNotes = response.players
  res.bigBlind = response.bigBlind
  res.smallBlind = response.smallBlind
  res.numberOfSeats = response.maxPlayers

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

const getRoomSpecs = (response, gameType) => {
  if (!response) return null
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

function extractData(this: TableConnector, response, gameType) {
  const gameInitResponse = gameInitData(response)
  const seatInfo = util.getSeatInfo(response.spectators)
  const potInfo = getPotInfo(response.timerResponse)
  const roomSpecs = getRoomSpecs(response, gameType)
  const themeEngine = getThemeEngineObject(response.themeEngineObject)

  const nonRitTableCards = util.splitCardsUtil(response.spectators.dealerCards) || []
  const ritTableCards = util.splitCardsUtil(response.spectators.dealerCardsRit) || []
  const allTableCards = ritTableCards.concat(ritTableCards)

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

  // const userInitialCaption = getCaptions(response.spectators.details)
  // this.emit('initialBadges', userInitialCaption)

  this.emit('seatInfo', seatInfo)
  if (response.timerResponse) {
    this.emit('showStaticBackCards', getStaticBackCards(response.spectators.details))
  }
  if (response.spectators.dealerCards) {
    this.emit('staticTableCards', { cards: allTableCards })
  }
  this.emit('tableChips', tableChips)
  this.emit('roomSpecs', roomSpecs)
  this.emit('themeEngine', themeEngine)
  this.emit('gameInitData', gameInitResponse)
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
  extractData.call(this, response.classObj, gameType)
}

export default {
  requestMethod: init,
}
