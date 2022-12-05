import { ZOOM_TOPUP_LOAD_REQUEST } from '../dummy-connector-methods'

function processTopUpLoad(this, response) {
  const result: any = {}

  result.userStake = this.parseFloat(response.balance)
  result.isTopUpAllowed = this.parseBool(response.topupLoad)
  result.topUpAvailabilityMessage = result.isTopUpAllowed ? '' : this.parseString(response.message)
  result.gameMinBuyIn = this.parseFloat(response.minbuyin)
  result.gameMaxBuyIn = this.parseFloat(response.maxbuyin)
  result.override = this.parseBool(response.message === 'Your previous request will be cancelled. Do you want to continue?')
  result.errorCode = this.parseInt(response.header)
  result.timestamp = null
  result.success = true

  return result
}

export default {
  responseHandlers: [{
    triggerAction: ZOOM_TOPUP_LOAD_REQUEST,
    processMethod: processTopUpLoad,
  }],
}
