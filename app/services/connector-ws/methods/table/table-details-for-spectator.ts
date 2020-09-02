import * as util from '../../utils/util-functions'

function getTableChips(response) {
  if (!response) {
    return []
  }
  const resp: any = []
  const bbId: any = {}
  const sbId: any = {}
  if (response.details) {
    for (const values in Object.values(response.details)) {
      if (response.details[values].sb === true) {
        sbId.seatId = Number(response.details[values].tableIndex)
        sbId.amount = Number(response.details[values].betAmount)
        resp.push(sbId)
      }
      if (response.details[values].bb === true) {
        bbId.seatId = Number(response.details[values].tableIndex)
        bbId.amount = Number(response.details[values].betAmount)
        resp.push(bbId)
      }
    }
  } else {
    sbId.seatId = null
    bbId.seatId = null
  }
  return resp
}

function actionTotalPotResponseHandler(response) {
  if (!response) {
    return {
      totalPotAmount: -1,
    }
  }

  const res: any = {}
  try {
    res.totalPotAmount = response.potAmount
  } catch (err) {
    console.error('Error at actionTotalPotResponseHandler', err)
    return err
  }
  return res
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

const getSeatIndices = res => {
  const indices = []
  for (const values in Object.values(res.details)) {
    if (res.details[values].status === 0) {
      indices.push(Number(res.details[values].tableIndex))
    }
  }
  return { seatIndices: indices, numberOfCards: getNumberOfCards(1) }
}

export function spectatorResponseHandler(response) {
  if (!response) {
    return {
      dealerSeatId: -1,
      // whoseTurnSeatId: -1,
      // dealerCards: null,
      // dealerCardsRit: null,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
    }
  }

  const res: any = {}
  // res.tableId = response.roomId
  res.dealerSeatId = util.getDealer(response.details)
  // res.gameId = response.tournamentId
  // res.dealerCards = util.getUserCards(response.dealerCards)
  // res.dealerCardsRit = util.getUserCards(response.dealerCardsRit)

  if (response.details) {
    for (const values in Object.values(response.details)) {
      if (response.details[values].sb === true) {
        res.smallBlindSeatId = Number(response.details[values].tableIndex)
      }
      if (response.details[values].bb === true) {
        res.bigBlindSeatId = Number(response.details[values].tableIndex)
      }
    }
  } else {
    res.smallBlindSeatId = null
    res.bigBlindSeatId = null
  }
  return res
}

export default {
  triggerAction: 'SpectatorResponse',
  responseHandlers: [
    {
      processMethod: util.getSeatInfo,
      mobxEventName: 'seatInfo',
    },
    {
      processMethod: spectatorResponseHandler,
      mobxEventName: 'gameInitData',
    },
    {
      processMethod: getSeatIndices,
      mobxEventName: 'dealCards',
    },
    {
      processMethod: actionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: getTableChips,
      mobxEventName: 'tableChips',
    },
  ],
}
