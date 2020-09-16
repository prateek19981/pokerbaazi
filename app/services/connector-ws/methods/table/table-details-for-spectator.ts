import * as util from '../../utils/util-functions'

function getTableChips(response) {
  if (!response) {
    return []
  }

  const blindsSeatId: any = []
  const bbId: any = {}
  const sbId: any = {}

  if (response.details) {
    for (const values in Object.values(response.details)) {
      if (response.details[values].sb === true) {
        sbId.seatId = Number(response.details[values].tableIndex)
        sbId.amount = Number(response.details[values].betAmount)
        blindsSeatId.push(sbId)
      }

      if (response.details[values].bb === true) {
        bbId.seatId = Number(response.details[values].tableIndex)
        bbId.amount = Number(response.details[values].betAmount)
        blindsSeatId.push(bbId)
      }
    }
  } else {
    sbId.seatId = null
    sbId.amount = 0
    bbId.seatId = null
    bbId.amount = 0
  }
  return blindsSeatId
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

export function getInitData(response) {
  if (!response) return {}

  const res: any = {}
  res.dealerSeatId = util.getDealer(response.details)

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
  triggerAction: 'SpectatorResponse',
  responseHandlers: [
    {
      processMethod: util.getSeatInfo,
      mobxEventName: 'seatInfo',
    },
    {
      processMethod: getInitData,
      mobxEventName: 'gameInitData',
    },
    {
      processMethod: getSeatIndices,
      mobxEventName: 'dealCards',
    },
    {
      processMethod: getTotalPotInfo,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: getTableChips,
      mobxEventName: 'tableChips',
    },
    {
      processMethod: flopValueHandler,
      mobxEventName: 'flopValue',
    },
  ],
}
