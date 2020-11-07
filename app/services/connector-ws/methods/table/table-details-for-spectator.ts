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
    data.numberOfCards = getNumberOfCards.call(this, response)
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
      if (user.sb === true) tableDetails.smallBlindSeatId = this.parseInt(user.tableIndex)
      if (user.bb === true) tableDetails.bigBlindSeatId = this.parseInt(user.tableIndex)
    }
    data.tableDetails = data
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
  this.emit('seatInfo', util.getSeatInfo.call(this, response))
  this.emit('tableInitData', getTableData.call(this, response))
  this.emit('dealCards', getSeatIndices.call(this, response))
  this.emit('potInfo', getTotalPotInfo.call(this, response))
  this.emit('tableChips', util.getTableChipsDetails.call(this, response))
  this.emit('flopValue', flopValueHandler.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails,
  }]
}
