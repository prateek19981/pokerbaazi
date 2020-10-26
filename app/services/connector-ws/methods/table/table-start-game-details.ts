import * as util from '../../utils/util-functions'

function getPostBlindStatus(response: any) {
  if (!response.autoPostBB) return 0
  else if (response.autoPostBB && !response.autoPostBBButtonClicked) return 1
  else return 2
}

function getInitData(response) {
  if (!response || !response.details) {
    return {
      dealerSeatId: -1,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
      isPlaying: false,
      postBlindStatus: 0,
      // straddleSeatId: -1,
    }
  }

  const res: any = {}

  for (const entries in Object.keys(response.details)) {
    if (response.details[entries].d === true) {
      res.dealerSeatId = response.details[entries].tableIndex
    }
    if (response.details[entries].sb === true) {
      res.smallBlindSeatId = response.details[entries].tableIndex
    }
    if (response.details[entries].bb === true) {
      res.bigBlindSeatId = response.details[entries].tableIndex
    }
    // if (response.details[entries].straddle === true) {
    //   res.straddleSeatId = response.details[entries].tableIndex
    // }
  }

  res.isPlaying = true

  if (response.autoPostBB || response.autoPostBB === 0) { (res.postBlindStatus = getPostBlindStatus(response)) }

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
  let cards = []
  let seatId
  const tableIndex = res.tableIndex
  for (const values in Object.values(res.details)) {
    indices.push(Number(res.details[values].tableIndex))
    if (res.playing) {
      const userCards = util.splitCardsUtil(res.details[values].playersCards)
      if (userCards[0] !== 'CB') {
        cards = userCards
        seatId = res.details[values].tableIndex
      }
    }
  }

  return { seatIndices: indices, numberOfCards: getNumberOfCards(1), userCards: cards, currentUserSeatId: seatId }
}

const getTotalPotInfo = response => {
  return { totalPotAmount: response.totalPotAmount }
}

export default {
  responseHandlers: [{
    triggerAction: 'StartGameResponse',
    mobxEventName: 'seatInfo',
    processMethod: util.getSeatInfo,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'gameInitData',
    processMethod: getInitData,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'dealCards',
    processMethod: getSeatIndices,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'totalPotInfo',
    processMethod: getTotalPotInfo,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'tableChips',
    processMethod: util.getTableChips,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'flopValue',
    processMethod: util.flopValueHandler,
  }],
}
