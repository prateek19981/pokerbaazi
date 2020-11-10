import * as util from '../../utils'
import { TableConnector } from '@services'

function getSeatIndices(this: TableConnector, response: any) {
  const data = {
    seatIndices: [],
    numberOfCards: 0,
    timestamp: 0
  }

  if (response && response.details) {
    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (this.parseInt(user.status) === 0) {
        data.seatIndices.push(this.parseInt(user.tableIndex))
      }
    }

    data.numberOfCards = util.getNumberOfCards.call(this, this.gameId)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getTableData(this: TableConnector, response: any) {
  const data = {
    tableDetails: {},
    timestamp: 0
  }

  if (response && response.details) {
    const tableDetails: any = {}
    tableDetails.dealerSeatId = util.getDealerSeatId.call(this, response.details)
    const usersDetails: any = Object.values(response.details)
    for (const user of usersDetails) {
      if (this.parseBool(user.sb)) tableDetails.smallBlindSeatId = this.parseInt(user.tableIndex)
      if (this.parseBool(user.bb)) tableDetails.bigBlindSeatId = this.parseInt(user.tableIndex)
    }

    data.tableDetails = tableDetails
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function flopValueHandler(this: TableConnector, response: any) {
  const data = {
    flopValue: 'preFlop',
    timestamp: 0
  }

  if (response) { data.timestamp = this.parseInt(response.timestamp) }
  return data
}

function getTotalPotInfo(this: TableConnector, response: any) {
  const data = {
    totalPotAmount: 0,
    timestamp: 0
  }

  if (response) {
    data.totalPotAmount = this.parseInt(response.totalPotAmount)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processSpectatorDetails(this: TableConnector, response) {
  this.fireEvent('table-auto-seat-info', util.getSeatInfo.call(this, response))
  this.fireEvent('table-auto-table-init-data', getTableData.call(this, response))
  this.fireEvent('table-auto-deal-cards', getSeatIndices.call(this, response))
  this.fireEvent('table-auto-pot-info', getTotalPotInfo.call(this, response))
  this.fireEvent('table-auto-table-chips', util.getTableChipsDetails.call(this, response))
  this.fireEvent('table-auto-flop-value', flopValueHandler.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails
  }]
}
