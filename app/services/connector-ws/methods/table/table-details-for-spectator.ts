import * as util from './utils'
import { TableConnector } from '@services'

function getNumberOfCards(this: TableConnector, response: any) {
  if (response && response.details) {
    const details: any = Object.values(response.details)[0]
    const cards: string = this.parseString(details.playersCards)
    return cards.split(',').length
  }

  return 0
}

function getSeatIndices(this: TableConnector, response: any) {
  if (response && response.details) {
    const indices: number[] = []

    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (this.parseInt(user.status) === 0) {
        indices.push(this.parseInt(user.tableIndex))
      }
    }

    return { seatIndices: indices, numberOfCards: getNumberOfCards.call(this, response) }
  }

  return {}
}

function getTableData(this: TableConnector, response: any) {
  if (response && response.details) {

    const res: any = {}
    res.dealerSeatId = util.getDealerSeatId.call(this, response.details)

    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (user.sb === true) res.smallBlindSeatId = this.parseInt(user.tableIndex)
      if (user.bb === true) res.bigBlindSeatId = this.parseInt(user.tableIndex)
    }

    return res
  }

  return {}
}

function flopValueHandler(this: TableConnector,) {
  return { flopValue: 'preFlop' }
}

function getTotalPotInfo(this: TableConnector, response: any) {
  return { totalPotAmount: this.parseInt(response.totalPotAmount) }
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'seatInfo',
    processMethod: util.getSeatInfo,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'tableInitData',
    processMethod: getTableData,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'dealCards',
    processMethod: getSeatIndices,
  },
  {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'potInfo',
    processMethod: getTotalPotInfo,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'tableChips',
    processMethod: util.getTableChipsDetails,
  }, {
    triggerAction: 'SpectatorResponse',
    mobxEventName: 'flopValue',
    processMethod: flopValueHandler,
  }]
}
