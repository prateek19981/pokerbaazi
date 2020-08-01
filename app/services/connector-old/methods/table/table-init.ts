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
const RESPONSE_TIMEOUT = 8000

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

const extractData = (response, event) => {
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
  event.emit('initial', userInitialCaption)
  if (response.timerResponse) {
    event.emit('showStaticBackCards', getStaticBackCards(response.spectators.details))
  }
  if (response.spectators.dealerCards) {
    event.emit('staticCards', tableCards)
  }
  event.emit('tableChips', tableChips)
  event.emit('roomSpecs', roomSpecs)
  event.emit('themeEngine', themeEngine)
  event.emit('gameInit', gameInitResponse)
  event.emit('seatInfo', seatInfo)
  event.emit('potInfo', potInfo)
  event.emit('userTurn', util.timeRemainResponseHandler(response.timerResponse))
}

async function tableInitRequest(session, roomId, tournamentId, serverId, gameType, lobbyId) {
  const params = await this.getGameSocket(session, roomId, tournamentId, serverId, lobbyId)

  const request = {
    type: 'InitRequest',
    classObj: {
      messageId: -1,
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: gameType,
    },
  }

  const responseTimeout = setTimeout(() => {
    return new Error('Init request timed out')
  }, RESPONSE_TIMEOUT)

  await params.socket.emitAsync('request', request, (err, data) => {
    clearTimeout(responseTimeout)

    if (err) {
      console.error('Error: ', err)
    }

    try {
      const parsedData = JSON.parse(data)
      extractData(parsedData.classObj, params.event)
    } catch (err) {
      console.info('Error at initRequest: ', err)
    }
  })
}

export default {
  requestMethod: tableInitRequest,
}
