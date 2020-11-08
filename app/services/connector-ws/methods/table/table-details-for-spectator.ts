import * as util from './utils'
import { TableConnector } from '@services'

function getSeatIndices(this: TableConnector, response: any) {
  if (response && response.details) {
    const indices: number[] = []

    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (this.parseInt(user.status) === 0) {
        indices.push(this.parseInt(user.tableIndex))
      }
    }

    return { seatIndices: indices, numberOfCards: util.getNumberOfCards.call(this, this.gameId) }
  }

  return {}
}

function getTableData(this: TableConnector, response: any) {
  const res: any = {}

  if (response && response.details) {
    res.dealerSeatId = util.getDealerSeatId.call(this, response.details)

    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (user.sb === true) res.smallBlindSeatId = this.parseInt(user.tableIndex)
      if (user.bb === true) res.bigBlindSeatId = this.parseInt(user.tableIndex)
    }

    return res
  }

  return res
}

function flopValueHandler(this: TableConnector,) {
  return { flopValue: 'preFlop' }
}

function getTotalPotInfo(this: TableConnector, response: any) {
  return { totalPotAmount: this.parseInt(response.totalPotAmount) }
}

function processSpectatorDetails(this: TableConnector, response) {
  this.emit('auto-seat-info', util.getSeatInfo.call(this, response))
  this.emit('auto-table-init-data', getTableData.call(this, response))
  this.emit('auto-deal-cards', getSeatIndices.call(this, response))
  this.emit('auto-pot-info', getTotalPotInfo.call(this, response))
  this.emit('auto-table-chips', util.getTableChipsDetails.call(this, response))
  this.emit('auto-flop-value', flopValueHandler.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails
  }]
}
