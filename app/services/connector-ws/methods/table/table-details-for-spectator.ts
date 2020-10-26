import * as util from '../../utils/util-functions'

function getNumberOfCards(res: any) {
  if (!res.details) return 0

  const details: any = Object.values(res.details)[0]
  const cards: string = details.playersCards
  return cards.split(',').length
}

const getSeatIndices = res => {
  const indices = []

  for (const values in Object.values(res.details)) {
    if (res.details[values].status === 0) {
      indices.push(Number(res.details[values].tableIndex))
    }
  }

  return { seatIndices: indices, numberOfCards: getNumberOfCards(res) }
}

function getInitData(response) {
  if (!response) return {}

  const res: any = {}
  res.dealerSeatId = util.getDealerSeatId(response.details)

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

const flopValueHandler = response => {
  return { flopValue: 'preFlop' }
}

const getTotalPotInfo = response => {
  return { totalPotAmount: response.totalPotAmount }
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'seatInfo',
    processMethod: util.getSeatInfo,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'gameInitData',
    processMethod: getInitData,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'dealCards',
    processMethod: getSeatIndices,
  },
  {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'totalPotInfo',
    processMethod: getTotalPotInfo,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'tableChips',
    processMethod: util.getTableChips,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'flopValue',
    processMethod: util.flopValueHandler,
  }],
}
