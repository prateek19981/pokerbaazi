import * as util from '../../utils'
import { TableConnector } from '@services'

// Here we have collect table chips aniamtion.
function getPotInfo(this: TableConnector, response) {

  if (response) {
    const nonRitPots = Object.values(response.potBetOrder || {}).map(pot => this.parseInt(pot))
    const ritPots = Object.values(response.potBetOrderRit || {}).map(pot => this.parseInt(pot))
    const data = [...nonRitPots, ...ritPots]
  }

  return {}
}

function getHandStrengthDetails(this: TableConnector, response) {
  if (response && this.parseString(response.handStrength)) {
    const data = this.parseString(response.handStrength)
  }

  return {}
}

function getDealerCardsDetails(this: TableConnector, response) {

  if (response && this.parseString(response.dealerCards)) {
    const data = util.splitCardsUtil.call(this, this.parseString(response.dealerCards))
  }

  return {}
}

function getFlopValue(this: TableConnector, response) {
  if (response) {
    return 'postFlop'
  }

  return 'preFlop'
}

function processRoundDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.potInfo = getPotInfo.call(this, response)
    data.tableCards = getDealerCardsDetails.call(this, response)
    data.handStrengthDetails = getHandStrengthDetails.call(this, response)
    data.flopValue = getFlopValue.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-round-details', data)

  // this.fireEvent('table-auto-collect-table-chips', null)
  // this.fireEvent('table-auto-pot-info', getPotInfo.call(this, response))
  // this.fireEvent('table-auto-reveal-cards', getDealerCardsDetails.call(this, response))
  // this.fireEvent('table-auto-hand-strength-details', getHandStrengthDetails.call(this, response))
  // this.fireEvent('table-auto-flop-value', getFlopValue.call(this, response))

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
