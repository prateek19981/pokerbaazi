import * as util from '../../utils'
import { TableConnector } from '@services'

function getSeatIndices(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    seatIndices: [],
    numberOfCards: 0,
  }

  if (source.details) {
    const usersDetails: any = Object.values(source.details)
    for (const user of usersDetails) {
      if (this.parseInt(user.status) === 0) {
        result.seatIndices.push(this.parseInt(user.tableIndex))
      }
    }

    result.numberOfCards = util.getNumberOfCards.call(this, this.gameId)
  }

  return result
}

function getTableData(this: TableConnector, response: any) {
  const source = response.classObj
  const data: any = {}

  if (source.details) {
    data.dealerSeatId = util.getDealerSeatId.call(this, source.details)
    // const usersDetails: any = Object.values(source.details)
    // for (const user of usersDetails) {
    //   if (this.parseBool(user.sb)) data.smallBlindSeatId = this.parseInt(user.tableIndex)
    //   if (this.parseBool(user.bb)) data.bigBlindSeatId = this.parseInt(user.tableIndex)
    // }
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
  const result: any = {}

  result.allSeatsInfo = util.getSeatInfo.call(this, response)
  result.tableInitData = getTableData.call(this, response)
  result.seatIndices = getSeatIndices.call(this, response)
  result.potInfo = getTotalPotInfo.call(this, response)
  result.tableChips = util.getTableChipsDetails.call(this, response)
  result.flopValue = flopValueHandler.call(this, response)

  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-auto-seat-info', util.getSeatInfo.call(this, response))
  // this.fireEvent('table-auto-table-init-data', getTableData.call(this, response))
  // this.fireEvent('table-auto-deal-cards', getSeatIndices.call(this, response))
  // this.fireEvent('table-auto-pot-info', getTotalPotInfo.call(this, response))
  // this.fireEvent('table-auto-table-chips', util.getTableChipsDetails.call(this, response))
  // this.fireEvent('table-auto-flop-value', flopValueHandler.call(this, response))

  // this.fireEvent('table-auto-init', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails
  }]
}
