import * as util from './utils'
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
  if (response && response.handStrength) {
    return { handStrength: this.parseString(response.handStrength) }
  }

  return {}
}

function getDealerCardsDetails(this: TableConnector, response) {
  if (response && response.dealerCards) {
    const cards = util.splitCardsUtil.call(this, this.parseString(response.dealerCards))
    return { cards }
  }

  return { cards: [] }
}

function getFlopValue(this: TableConnector, response) {
  if (response) return { flopValue: 'postFlop' }

  return { flopValue: 'preFlop' }
}

function processRoundDetails(this: TableConnector, response) {
  this.emit('auto-collect-table-chips', null)
  this.emit('auto-pot-info', getPotInfo.call(this, response))
  this.emit('auto-reveal-cards', getDealerCardsDetails.call(this, response))
  this.emit('auto-hand-strength-details', getHandStrengthDetails.call(this, response))
  this.emit('auto-flop-value', getFlopValue.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
