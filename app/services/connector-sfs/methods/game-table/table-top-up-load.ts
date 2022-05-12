import { TOPUP_LOAD_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function processTopUpLoad(this: RoomHandler, response) {
  const result: any = {}

  result.userStake = this.parseFloat(response.balance)
  result.isTopUpAllowed = this.parseBool(response.topupLoad)
  result.topUpAvailabilityMessage = result.isTopUpAllowed ? '' : this.parseString(response.message)
  result.gameMinBuyIn = this.parseFloat(response.minbuyin || this.roomProperties.minBuyIn)
  result.gameMaxBuyIn = this.parseFloat(response.maxbuyin || this.roomProperties.maxBuyIn)
  result.override = this.parseBool(response.message === 'Your previous request will be cancelled. Do you want to continue?')
  result.errorCode = this.parseInt(response.header)
  result.timestamp = null
  result.success = true

  return result
}

async function topUpLoadRequest(this: RoomHandler, seatId, isOverride) {
  try {
    const data = {
      isOverride: this.parseBool(isOverride),
    }
    const response: any = await this.emitAsync(
      TOPUP_LOAD_REQUEST, data, this.room._name, [{
        triggerAction: TOPUP_LOAD_REQUEST,
        processMethod: processTopUpLoad,
      }],
      10000,
    )
    return response[TOPUP_LOAD_REQUEST]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: topUpLoadRequest,
  responseHandlers: [{
    triggerAction: TOPUP_LOAD_REQUEST,
    processMethod: processTopUpLoad,
  }],
}
