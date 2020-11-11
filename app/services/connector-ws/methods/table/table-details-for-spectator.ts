import * as util from '../../utils'
import { TableConnector } from '@services'

function getSeatIndices(this: TableConnector, response: any) {
  const data = {
    seatIndices: [],
    numberOfCards: 0,
  }

  if (response && response.details) {
    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (this.parseInt(user.status) === 0) {
        data.seatIndices.push(this.parseInt(user.tableIndex))
      }
    }

    data.numberOfCards = util.getNumberOfCards.call(this, this.gameId)
  }

  return data
}

function getTableData(this: TableConnector, response: any) {
  const data: any = {}

  if (response && response.details) {
    data.dealerSeatId = util.getDealerSeatId.call(this, response.details)
    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (this.parseBool(user.sb)) data.smallBlindSeatId = this.parseInt(user.tableIndex)
      if (this.parseBool(user.bb)) data.bigBlindSeatId = this.parseInt(user.tableIndex)
    }
  }

  return data
}

function flopValueHandler(this: TableConnector, response: any) {
  return { flopValue: 'preFlop' }
}

function getTotalPotInfo(this: TableConnector, response: any) {
  const data = { totalPotAmount: 0 }

  if (response) {
    data.totalPotAmount = this.parseInt(response.totalPotAmount)
  }

  return data
}

function processSpectatorDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }
  if (response) {
    data.allSeatsInfo = util.getSeatInfo.call(this, response)
    data.tableInitData = getTableData.call(this, response)
    data.seatIndices = getSeatIndices.call(this, response)
    data.potInfo = getTotalPotInfo.call(this, response)
    data.tableChips = util.getTableChipsDetails.call(this, response)
    data.flopValue = flopValueHandler.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-seat-info', util.getSeatInfo.call(this, response))
  // this.fireEvent('table-auto-table-init-data', getTableData.call(this, response))
  // this.fireEvent('table-auto-deal-cards', getSeatIndices.call(this, response))
  // this.fireEvent('table-auto-pot-info', getTotalPotInfo.call(this, response))
  // this.fireEvent('table-auto-table-chips', util.getTableChipsDetails.call(this, response))
  // this.fireEvent('table-auto-flop-value', flopValueHandler.call(this, response))

  this.fireEvent('table-auto-init', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails
  }]
}
