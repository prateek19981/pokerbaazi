import { ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

async function processUserBalanceInfo(this: SfsConnector, response) {
  const result: any = { success: true, balance: 0, maxBuyIn: 0, minBuyIn: 0 }
  result.balance = response.balance
  result.maxBuyIn = response.maxBuyIn
  result.minBuyIn = response.minBuyIn
  return result
}

async function getUserBalanceInfo(this: SfsConnector, roomName) {
  try {
    const response: any = await this.emitAsync(
      ZOOM_LOBBY_EVENT.USER_BALANCE_INFO,
      null,
      roomName,
      [
        {
          triggerAction: ZOOM_LOBBY_EVENT.USER_BALANCE_INFO,
          processMethod: processUserBalanceInfo,
        },
      ],
      10000,
    )
    return response[ZOOM_LOBBY_EVENT.USER_BALANCE_INFO]
  } catch (err) {
    Logger.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: getUserBalanceInfo,
}
