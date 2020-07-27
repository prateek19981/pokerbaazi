import * as util from '../../utils/util-functions'

function getTableChip(response) {
  if (!response) {
    return [
      {
        seatId: '-1',
        amount: -1,
      },
    ]
  }
  const resp = []
  const bbId = {}
  const sbId = {}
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
  const res = {}
  try {
    res.totalPotAmount = response.potAmount
  } catch (e) {
    console.error('Error at actionTotalPotResponseHandler', e)
  }
  return res
}
const getSeatIndices = res => {
  const indices = []
  for (const values in Object.values(res.details)) {
    if (res.details[values].status === 0) {
      indices.push(Number(res.details[values].tableIndex))
    }
  }
  return indices
}

export function spectatorResponseHandler(response) {
  if (!response) {
    return {
      dealerSeatId: -1,
      whoseTurnSeatId: -1,
      dealerCards: null,
      dealerCardsRit: null,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
    }
  }
  const res = {}
  res.tableId = response.roomId
  // res.isActive=response.
  res.dealerSeatId = util.getDealer(response.details)
  res.gameId = response.tournamentId
  // res.whoseTurnSeatId =
  res.dealerCards = util.getUserCards(response.dealerCards)
  res.dealerCardsRit = util.getUserCards(response.dealerCardsRit)

  // bb= bigBlind & sb= smallBlind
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
      mobxEventName: 'gameInit',
    },
    {
      processMethod: getSeatIndices,
      mobxEventName: 'gameReady',
    },
    {
      processMethod: actionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: getTableChip,
      mobxEventName: 'tableChips',
    },
  ],
}
