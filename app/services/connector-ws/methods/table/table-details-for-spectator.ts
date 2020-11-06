import * as util from './utils'

const getNumberOfCards = (response: any) => {
  if (response && response.details) {
    const details: any = Object.values(response.details)[0]
    const cards: string = details.playersCards
    return cards.split(',').length
  }

  return 0
}

const getSeatIndices = (response: any) => {
  if (response && response.details) {
    const indices = []

    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (user.status === 0) {
        indices.push(parseInt(user.tableIndex))
      }
    }

    return { seatIndices: indices, numberOfCards: getNumberOfCards(response) }
  }

  return {}
}

const getTableData = (response: any) => {
  if (response && response.details) {

    const res: any = {}
    res.dealerSeatId = util.getDealerSeatId(response.details)

    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (user.sb === true) res.smallBlindSeatId = parseInt(user.tableIndex)
      if (user.bb === true) res.bigBlindSeatId = parseInt(user.tableIndex)
    }

    return res
  }

  return {}
}

const flopValueHandler = () => {
  return { flopValue: 'preFlop' }
}

const getTotalPotInfo = (response: any) => {
  return { totalPotAmount: response.totalPotAmount }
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
