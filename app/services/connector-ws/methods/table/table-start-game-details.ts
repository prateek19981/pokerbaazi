import * as util from './utils'
import { TableConnector } from '@services'

function getPostBlindStatus(this: TableConnector, response: any) {
  if (!response.autoPostBB) return 0
  else if (response.autoPostBB && !response.autoPostBBButtonClicked) return 1
  else return 2
}

function getInitData(this: TableConnector, response) {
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
      res.dealerSeatId = this.parseInt(response.details[entries].tableIndex)
    }
    if (response.details[entries].sb === true) {
      res.smallBlindSeatId = this.parseInt(response.details[entries].tableIndex)
    }
    if (response.details[entries].bb === true) {
      res.bigBlindSeatId = this.parseInt(response.details[entries].tableIndex)
    }
    // if (response.details[entries].straddle === true) {
    //   res.straddleSeatId = response.details[entries].tableIndex
    // }
  }

  res.isPlaying = true

  if (response.autoPostBB || response.autoPostBB === 0) { (res.postBlindStatus = getPostBlindStatus.call(this, response)) }

  return res
}

function getNumberOfCards(this: TableConnector, gameType: number) {
  switch (gameType) {
    case 1:
      return 2
    case 2:
      return 4
    default:
      return 5
  }
}

function getSeatIndices(this: TableConnector, res) {
  const indices = []
  let cards = []
  let seatId
  const tableIndex = this.parseInt(res.tableIndex)
  for (const values in Object.values(res.details)) {
    indices.push(this.parseInt(res.details[values].tableIndex))
    if (res.playing) {
      const userCards = util.splitCardsUtil.call(this, res.details[values].playersCards)
      if (userCards[0] !== 'CB') {
        cards = userCards
        seatId = this.parseInt(res.details[values].tableIndex)
      }
    }
  }

  return { seatIndices: indices, numberOfCards: getNumberOfCards.call(this, 1), userCards: cards, currentUserSeatId: seatId }
}

function getTotalPotInfo(this: TableConnector, response) {
  return { totalPotAmount: this.parseInt(response.totalPotAmount) }
}

export default {
  responseHandlers: [{
    triggerAction: 'StartGameResponse',
    mobxEventName: 'seatInfo',
    processMethod: util.getSeatInfo,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'tableInitData',
    processMethod: getInitData,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'dealCards',
    processMethod: getSeatIndices,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'potInfo',
    processMethod: getTotalPotInfo,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'tableChips',
    processMethod: util.getTableChipsDetails,
  }, {
    triggerAction: 'StartGameResponse',
    mobxEventName: 'flopValue',
    processMethod: util.flopValueHandler,
  }]
}
