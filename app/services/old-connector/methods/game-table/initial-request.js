import * as util from '../../utils/util-functions'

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
const timeOut = 8000

const getPotInfo = res => {
  if (!res) return [{ totalPotAmount: null, potAmountList: [], potAmountListRit: null }]
  const potInfo = {}
  potInfo.totalPotAmount = res.totalPotAmount
  potInfo.potAmountList = []
  potInfo.potAmountListRit = null
  return { ...potInfo }
}

const gameInitData = response => {
  if (!response) {
    return [
      {
        dealerSeatId: -1,
        whoseTurnSeatId: -1,
        dealerCards: null,
        dealerCardsRit: null,
        smallBlindSeatId: -1,
        bigBlindSeatId: -1,
      },
    ]
  }
  const res = {}
  res.tableId = response.roomId
  res.dealerSeatId = util.getDealer(response.spectators.details)
  res.gameId = response.tournamentId
  // res.whoseTurnSeatId =
  res.dealerCards = util.getUserCards(response.spectators.dealerCards)
  res.dealerCardsRit = util.getUserCards(response.spectators.dealerCardsRit)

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
  const res = {}
  res.ante = response.ante
  res.rake = response.rake
  res.maxSize = response.maxPlayers
  res.isAnonymous = response.anonymousTable
  res.ritCheckBox = response.ritCheckBox
  res.playerHandTime = response.playerHandTime
  res.antiBankingTime = response.antiBankingTime
  // res.extraTime = response.timerResponse.availableExtraTime
  // res.disconnectTime=response.
  // res.additionalExtraTime=response.
  // res.playerMaxExtraTime=response.
  return { roomSpecs: res }
}

const getThemeEngineObject = response => {
  const res = {}
  params.map(ele => {
    res[ele] = response[ele]
  })
  return { themeEngineDetails: res }
}

function getStaticBackCards(res) {
  if (!res) return []
  const backCards = []
  for (const value in Object.values(res)) {
    if (res[value].status !== 3 && res[value].status !== 2 && res[value].status !== 1) {
      backCards.push(Number(res[value].tableIndex))
    }
  }
  return { seatIndices: backCards, numberOfCards: 2 }
}

const extractData = response => {
  const gameInitResponse = gameInitData(response)
  const seatInfo = util.getSeatInfo(response.spectators)
  const potInfo = getPotInfo(response.timerResponse)
  const roomSpecs = getRoomSpecs(response)
  const themeEngine = getThemeEngineObject(response.themeEngineObject)
  const tableCards = util.getUserCards(response.spectators.dealerCards)
  const tableChips = util.getTableChips(response.spectators.details)

  function getCaptions(details) {
    if (!details) return []
    const captionInfo = []
    for (const value in Object.values(details)) {
      captionInfo.push({
        seatId: Number(details[value].tableIndex),
        caption:
          details[value].userAction === null
            ? details[value].userFold && 'Fold'
            : details[value].userAction,
        playerId: details[value].userId,
      })
    }
    return captionInfo
  }

  const userInitialCaption = getCaptions(response.spectators.details)
  this.emit('initial', userInitialCaption)
  if (response.timerResponse) {
    this.emit('showStaticBackCards', getStaticBackCards(response.spectators.details))
  }
  if (response.spectators.dealerCards) {
    this.emit('staticCards', tableCards)
  }
  this.emit('tableChips', tableChips)
  this.emit('roomSpecs', roomSpecs)
  this.emit('themeEngine', themeEngine)
  this.emit('gameInit', gameInitResponse)
  this.emit('seatInfo', seatInfo)
  this.emit('potInfo', potInfo)
  this.emit('userTurn', util.timeRemainResponseHandler(response.timerResponse))
}
async function initRequest(session, roomId, tournamentId, serverId, gameType) {
  const socket = await this.getGameSocket(session, roomId, tournamentId, serverId)

  const request = {
    type: 'InitRequest',
    classObj: {
      messageId: -1,
      roomId: roomId,
      sessionId: self.session.sessionId,
      gameType: gameType,
    },
  }
  const timeout = setTimeout(() => {
    return new Error('Init request timed out')
  }, timeOut)
  await socket.emit('request', request, (err, data) => {
    clearTimeout(timeout)
    if (err) {
      console.error('Error: ', err)
    }
    try {
      const parsedData = JSON.parse(data)
      extractData(parsedData.classObj)
    } catch (err) {
      console.info('Error at initRequest: ', err)
    }
  })
}
export default {
  requestMethod: initRequest,
  // triggerAction: 'WaitingListResponse',
  // responseHandlers: [
  // {
  //   processMethod: waitingListResponseHandler,
  //   mobxEventName: 'waitListStatus',
  // },
  // ],
}
