import { ZOOM_LOBBY_EVENT, TABLE_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function processTopUpLoad(this: SfsConnector, response) {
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

async function topUpLoadRequest(this: SfsConnector, seatId, isOverride, uniquePlayerId, roomName) {
  try {
    const data = {
      isOverride: this.parseBool(isOverride),
      ...(uniquePlayerId && { id: uniquePlayerId })
    }

    const eventName = uniquePlayerId ? ZOOM_LOBBY_EVENT.TOP_UP_LOAD : TABLE_EVENT.TOP_UP_LOAD

    Logger.log(`topUpLoadRequest address - ${this.address} roomName -  ${roomName} uniquePlayerId - ${uniquePlayerId}`)
    const response: any = await this.emitAsync(
      eventName, data, roomName, [{
        triggerAction: eventName,
        processMethod: processTopUpLoad,
      }],
      10000,
    )
    return response[eventName]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: topUpLoadRequest,
  responseHandlers: [{
    triggerAction: ZOOM_LOBBY_EVENT.TOP_UP_LOAD,
    processMethod: processTopUpLoad,
  },
  {
    triggerAction: TABLE_EVENT.TOP_UP_LOAD,
    processMethod: processTopUpLoad,
  }],
}
