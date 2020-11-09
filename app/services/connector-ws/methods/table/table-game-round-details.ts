import * as util from '../../utils'
import { TableConnector } from '@services'

function getPotInfo(this: TableConnector, response) {
  if (response) {
    const nonRitPots = Object.values(response.potBetOrder || {}).map(pot => this.parseInt(pot))
    const ritPots = Object.values(response.potBetOrderRit || {}).map(pot => this.parseInt(pot))
    return { potAmountList: [...nonRitPots, ...ritPots] }
  }

  return { potAmountList: [] }
}

function getHandStrengthDetails(this: TableConnector, response) {
  const data = {
    handStrength: '',
    timestamp: 0,
  }

  if (response && this.parseString(response.handStrength)) {
    data.handStrength = this.parseString(response.handStrength)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getDealerCardsDetails(this: TableConnector, response) {
  const data = {
    cards: [],
    timestamp: 0,
  }

  if (response && this.parseString(response.dealerCards)) {
    data.cards = util.splitCardsUtil.call(this, this.parseString(response.dealerCards))
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getFlopValue(this: TableConnector, response) {
  const data = {
    flopValue: 'preFlop',
    timestamp: 0,
  }

  if (response) {
    data.flopValue = 'postFlop'
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processRoundDetails(this: TableConnector, response) {
  this.fireEvent('table-auto-collect-table-chips', null)
  this.fireEvent('table-auto-pot-info', getPotInfo.call(this, response))
  this.fireEvent('table-auto-reveal-cards', getDealerCardsDetails.call(this, response))
  this.fireEvent('table-auto-hand-strength-details', getHandStrengthDetails.call(this, response))
  this.fireEvent('table-auto-flop-value', getFlopValue.call(this, response))

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
